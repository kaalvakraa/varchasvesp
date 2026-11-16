// Screen audit. Visits each route in light and dark mode and records text contrast (4.5:1, 3:1 for large text),
// sideways page scroll, server and script errors, and unstyled focus. Writes one JSON row per route and mode.
// Needs: npm i playwright-core (not a project dependency), a running web app and API, and a demo login.
//   AUDIT_PASSWORD=... BASE=http://localhost:3110 node scripts/screen-audit.cjs routes.json out.json [width] [screenshotDir]
//   routes.json is a list of paths such as ["/dashboard", "/inventory/items"]. MODES=light,dark by default; NOLOGIN=1 for signed-out pages.
// Screen audit: visits routes in light and dark, records contrast, overflow, errors. Usage: node audit.cjs routes.json out.json [width] [shots]
const { chromium } = require("playwright-core");
const fs = require("fs");
const path = require("path");

const BASE = process.env.BASE || "http://localhost:3110";
const routes = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const outFile = process.argv[3];
const width = Number(process.argv[4] || 1440);
const shotDir = process.argv[5] || "";
const modes = (process.env.MODES || "light,dark").split(",");

const pageScript = () => {
  const cv = document.createElement("canvas"); cv.width = cv.height = 1; const cx = cv.getContext("2d", { willReadFrequently: true });
  const memo = new Map();
  const parse = (c) => {
    if (!c) return null;
    if (memo.has(c)) return memo.get(c);
    let out = null;
    const m = c.match(/^rgba?\(([^)]+)\)$/);
    if (m) { const p = m[1].split(/[ ,\/]+/).map(Number); out = { r: p[0], g: p[1], b: p[2], a: p[3] ?? 1 }; }
    else { cx.clearRect(0, 0, 1, 1); cx.fillStyle = "#000"; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; out = { r: d[0], g: d[1], b: d[2], a: d[3] / 255 }; }
    memo.set(c, out); return out;
  };
  const over = (top, bot) => {
    const a = top.a + bot.a * (1 - top.a);
    if (a === 0) return { r: 0, g: 0, b: 0, a: 0 };
    return { r: (top.r * top.a + bot.r * bot.a * (1 - top.a)) / a, g: (top.g * top.a + bot.g * bot.a * (1 - top.a)) / a, b: (top.b * top.a + bot.b * bot.a * (1 - top.a)) / a, a };
  };
  const lum = ({ r, g, b }) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const ratio = (a, b) => { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };
  const root = parse(getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() ? (() => { const d = document.createElement("div"); d.style.color = getComputedStyle(document.documentElement).getPropertyValue("--bg"); document.body.appendChild(d); const c = getComputedStyle(d).color; d.remove(); return c; })() : "rgb(255,255,255)") || { r: 255, g: 255, b: 255, a: 1 };
  const issues = [];
  const seen = new Set();
  const vw = window.innerWidth;
  const sel = (el) => { let s = el.tagName.toLowerCase(); if (el.id) s += "#" + el.id; const cl = (el.getAttribute("class") || "").split(/\s+/).filter(Boolean).slice(0, 3).join("."); if (cl) s += "." + cl; return s; };
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n; let checked = 0;
  while ((n = walker.nextNode())) {
    const text = n.nodeValue.trim();
    if (!text) continue;
    const el = n.parentElement;
    if (!el || ["SCRIPT", "STYLE", "NOSCRIPT"].includes(el.tagName) || el.closest(".sr-only")) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") continue;
    // effective opacity
    let op = 1; let hidden = false; let bgUnknown = false; let blur = false;
    const chain = [];
    for (let e = el; e && e !== document.documentElement; e = e.parentElement) {
      const s = getComputedStyle(e);
      op *= Number(s.opacity);
      if (s.display === "none" || s.visibility === "hidden") hidden = true;
      chain.push(e);
    }
    if (hidden || op < 0.05) continue;
    // skip offscreen elements
    if (r.bottom < 0 || r.top > window.innerHeight * 6) continue;
    // background composite from top-most ancestor down
    let bg = { ...root, a: 1 };
    for (let i = chain.length - 1; i >= 0; i--) {
      const s = getComputedStyle(chain[i]);
      if (s.backgroundImage && s.backgroundImage !== "none") { bgUnknown = true; const m = s.backgroundColor; const p = parse(m); if (p && p.a > 0) bg = over(p, bg); }
      else { const p = parse(s.backgroundColor); if (p && p.a > 0) bg = over(p, bg); }
      if (s.backdropFilter && s.backdropFilter !== "none") blur = true;
    }
    let fg = parse(cs.color) || { r: 0, g: 0, b: 0, a: 1 };
    fg = { ...fg, a: fg.a * op };
    const fgc = over(fg, bg);
    const cr = ratio(fgc, bg);
    checked++;
    const px = parseFloat(cs.fontSize); const bold = parseInt(cs.fontWeight, 10) >= 700;
    const large = px >= 24 || (px >= 18.66 && bold);
    const need = large ? 3 : 4.5;
    if (cr < need && !(bgUnknown && cr >= 3)) {
      const key = sel(el) + "|" + cr.toFixed(1);
      if (seen.has(key)) continue;
      seen.add(key);
      const dis = el.closest("[disabled],[aria-disabled=true]");
      issues.push({ kind: bgUnknown ? "contrast?" : "contrast", ratio: Number(cr.toFixed(2)), need, text: text.slice(0, 40), el: sel(el), fg: cs.color, bg: `rgb(${bg.r | 0},${bg.g | 0},${bg.b | 0})`, disabled: !!dis, blur });
    }
  }
  const out = { checked, issues: issues.slice(0, 60) };
  out.hscroll = document.documentElement.scrollWidth > vw + 1 ? document.documentElement.scrollWidth - vw : 0;
  const over2 = [];
  document.querySelectorAll("body *").forEach((e) => { const r = e.getBoundingClientRect(); if (r.width > 0 && r.right > vw + 2 && getComputedStyle(e).position !== "fixed" && !e.closest("[data-no-stack],.overflow-x-auto,[class*=overflow]")) over2.push(sel(e) + ":" + Math.round(r.right)); });
  out.overflow = over2.slice(0, 5);
  out.text = document.body.innerText.slice(0, 120).replace(/\s+/g, " ");
  out.errorText = /something went wrong|application error|unhandled|internal server error|could not load|failed to load/i.test(document.body.innerText) ? document.body.innerText.match(/something went wrong|application error|unhandled|internal server error|could not load|failed to load/i)[0] : "";
  out.title = document.title;
  const veil = [...document.querySelectorAll("body *")].filter((e) => { const s = getComputedStyle(e); return (s.backdropFilter !== "none" && s.backdropFilter) && s.position === "fixed" && e.getBoundingClientRect().width > vw * 0.9; }).map(sel);
  out.fullBlur = veil.slice(0, 3);
  return out;
};

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: true });
  const results = [];
  for (const mode of modes) {
    const ctx = await browser.newContext({ viewport: { width, height: width < 600 ? 800 : 900 }, colorScheme: mode, deviceScaleFactor: 1 });
    if (!process.env.NOLOGIN) { const r = await ctx.request.post(BASE + "/api/auth/login", { data: { email: process.env.AUDIT_EMAIL || "demo@varchasv.test", password: process.env.AUDIT_PASSWORD } }); if (!r.ok()) throw new Error("login failed " + r.status()); }
    await ctx.addCookies([{ name: "vtheme", value: mode, url: BASE }]);
    await ctx.addInitScript(() => { try { localStorage.setItem("varchasv_tour_seen", "1"); } catch {} });
    const page = await ctx.newPage();
    for (const route of routes) {
      const errs = [];
      const onerr = (e) => errs.push("pageerror: " + String(e.message).slice(0, 120));
      const onres = (res) => { if (res.status() >= 500) errs.push(`HTTP ${res.status()} ${res.url().replace(BASE, "").slice(0, 80)}`); };
      page.on("pageerror", onerr); page.on("response", onres);
      const t0 = Date.now();
      let nav = "ok";
      try {
        await page.goto(BASE + route, { waitUntil: "load", timeout: 60000 });
        await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
        await page.waitForTimeout(500);
      } catch (e) { nav = "nav-fail: " + String(e.message).slice(0, 80); }
      let res = { nav };
      try {
        const theme = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
        Object.assign(res, await page.evaluate(pageScript));
        res.theme = theme;
        // focus ring check on first three tabs
        const rings = [];
        for (let i = 0; i < 3; i++) {
          await page.keyboard.press("Tab");
          rings.push(await page.evaluate(() => { const a = document.activeElement; if (!a || a === document.body) return "none"; const s = getComputedStyle(a); const has = (s.outlineStyle !== "none" && parseFloat(s.outlineWidth) > 0) || (s.boxShadow && s.boxShadow !== "none"); return has ? "ok" : (a.tagName + ":" + (a.textContent || "").trim().slice(0, 20)); }));
        }
        res.focus = rings.filter((x) => x !== "ok" && x !== "none");
        if (shotDir) { fs.mkdirSync(shotDir, { recursive: true }); await page.screenshot({ path: path.join(shotDir, `${mode}-${route.replace(/[^a-z0-9]+/gi, "_") || "root"}.jpg`), type: "jpeg", quality: 55 }); }
      } catch (e) { res.evalError = String(e.message).slice(0, 120); }
      page.off("pageerror", onerr); page.off("response", onres);
      res.route = route; res.mode = mode; res.errs = errs.slice(0, 4); res.ms = Date.now() - t0; res.url = page.url().replace(BASE, "");
      results.push(res);
      if (results.length % 10 === 0) fs.writeFileSync(outFile, JSON.stringify(results));
    }
    await ctx.close();
  }
  fs.writeFileSync(outFile, JSON.stringify(results));
  await browser.close();
  console.log("done", results.length);
})();
