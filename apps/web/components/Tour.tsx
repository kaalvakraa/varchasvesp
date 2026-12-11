"use client";

import { ArrowLeft, ArrowRight, Compass, X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { markTourSeen } from "@/lib/tour-seen";

export interface TourStep {
  /** Matches a `data-tour="…"` attribute somewhere on the page. A step whose target is not on screen is skipped, not stuck. */
  target: string;
  title: string;
  body: string;
  /** Where the card sits relative to the target; default "bottom". */
  side?: "top" | "bottom" | "left" | "right";
}

// Whether a user has seen the tour is kept per user (QA-B-012): lib/tour-seen.ts.
export { tourAlreadySeen } from "@/lib/tour-seen";

const Ctx = createContext<{ start: (steps: TourStep[], userId?: string) => void } | null>(null);

/** `const { start } = useTour(); start(steps, userId)` from anywhere (a header button, a page's own effect). With a user, finishing or skipping records that they have seen it. */
export function useTour() {
  const c = useContext(Ctx);
  if (!c) return { start: () => undefined };
  return c;
}

/** A short, four-to-six step walk-through that dims the page and spotlights one real element at a time. Built in-house (no third-party tour library) to match the rest of this app and keep the bundle small. */
export function TourProvider({ children }: { children: ReactNode }) {
  const [steps, setSteps] = useState<TourStep[] | null>(null);
  const [index, setIndex] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [seenBy, setSeenBy] = useState<string | null>(null);

  const start = useCallback((s: TourStep[], userId?: string) => {
    setSteps(s);
    setIndex(0);
    setSeenBy(userId ?? null);
  }, []);
  const value = useMemo(() => ({ start }), [start]);

  const step = steps?.[index] ?? null;

  // Find the target, scroll it into view, and track its position (menus and panels can shift it).
  useEffect(() => {
    if (!step) {
      setRect(null);
      return;
    }
    const el = document.querySelector<HTMLElement>(`[data-tour="${step.target}"]`);
    // An element hidden at this screen size (the rail on a phone) has no boxes: treat it as not on screen.
    if (!el || !el.getClientRects().length) {
      // The element this step wants isn't on screen right now (a different tab, a collapsed menu): skip ahead rather than stall the tour.
      if (steps && index < steps.length - 1) setIndex(index + 1);
      else finish();
      return;
    }
    el.scrollIntoView({ block: "center", behavior: "smooth" });
    const update = () => setRect(el.getBoundingClientRect());
    update();
    const id = setInterval(update, 200);
    window.addEventListener("resize", update);
    return () => {
      clearInterval(id);
      window.removeEventListener("resize", update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, index]);

  function finish() {
    if (seenBy) markTourSeen(seenBy);
    setSteps(null);
    setRect(null);
  }

  return (
    <Ctx.Provider value={value}>
      {children}
      {step && rect ? (
        <div className="fixed inset-0 z-[90]" role="dialog" aria-modal="true" aria-label={step.title}>
          {/* The dimmed backdrop, with a bright cut-out around the target drawn as four rectangles so clicks never land on the dimmed layer. */}
          <div className="fixed inset-0 bg-black/55" style={{ clipPath: spotlightClip(rect) }} aria-hidden />
          <div className="pointer-events-none fixed rounded-lg ring-2 ring-primary transition-all duration-150" style={{ top: rect.top - 4, left: rect.left - 4, width: rect.width + 8, height: rect.height + 8 }} aria-hidden />
          <Card step={step} index={index} count={steps!.length} rect={rect}
            onNext={() => (index < steps!.length - 1 ? setIndex(index + 1) : finish())}
            onBack={() => setIndex((i) => Math.max(0, i - 1))}
            onSkip={finish} />
        </div>
      ) : null}
    </Ctx.Provider>
  );
}

/** A clip-path covering the whole screen minus a rectangle around the target, so the dimming never blocks pointer events on the spotlighted element. */
function spotlightClip(r: DOMRect) {
  const pad = 6;
  const x0 = Math.max(0, r.left - pad), y0 = Math.max(0, r.top - pad), x1 = r.right + pad, y1 = r.bottom + pad;
  return `polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 ${y0}px, ${x1}px ${y0}px, ${x1}px ${y1}px, ${x0}px ${y1}px, ${x0}px ${y0}px, 0 ${y0}px)`;
}

function Card({ step, index, count, rect, onNext, onBack, onSkip }: { step: TourStep; index: number; count: number; rect: DOMRect; onNext: () => void; onBack: () => void; onSkip: () => void }) {
  const side = step.side ?? (rect.bottom + 180 < window.innerHeight ? "bottom" : "top");
  const style: React.CSSProperties =
    side === "bottom" ? { top: rect.bottom + 14, left: clampX(rect.left) }
    : side === "top" ? { top: Math.max(14, rect.top - 14 - 170), left: clampX(rect.left) }
    : side === "right" ? { top: rect.top, left: Math.min(window.innerWidth - 336, rect.right + 14) }
    : { top: rect.top, left: Math.max(14, rect.left - 336 - 14) };

  return (
    <div className="fixed z-[91] w-80 rounded-xl border border-border-strong bg-surface p-4 text-text shadow-card motion-safe:animate-[rise_120ms_ease-out]" style={style}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[0.78rem] font-semibold text-primary"><Compass className="size-3.5" aria-hidden />Step {index + 1} of {count}</div>
        <button type="button" onClick={onSkip} aria-label="Close the tour" className="rounded-md p-1 text-muted hover:bg-surface-2"><X className="size-4" /></button>
      </div>
      <h3 className="mt-1.5 text-[0.95rem] font-bold">{step.title}</h3>
      <p className="mt-1 text-[0.86rem] leading-snug text-muted">{step.body}</p>
      <div className="mt-3 flex items-center justify-between">
        <button type="button" onClick={onSkip} className="text-[0.82rem] font-medium text-muted hover:text-text">Skip the tour</button>
        <div className="flex gap-1.5">
          {index > 0 ? <button type="button" onClick={onBack} className="inline-flex h-8 items-center gap-1 rounded-md border border-border-input px-2.5 text-[0.84rem] font-medium hover:bg-surface-2"><ArrowLeft className="size-3.5" />Back</button> : null}
          <button type="button" onClick={onNext} className="inline-flex h-8 items-center gap-1 rounded-md bg-primary px-3 text-[0.84rem] font-semibold text-on-primary hover:bg-primary-hover">
            {index < count - 1 ? <>Next<ArrowRight className="size-3.5" /></> : "Done"}
          </button>
        </div>
      </div>
    </div>
  );
}

const clampX = (x: number) => Math.min(Math.max(14, x), (typeof window === "undefined" ? x : window.innerWidth) - 334);
