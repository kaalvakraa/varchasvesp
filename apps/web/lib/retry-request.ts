/** Durable identities for uncertain desktop-demo requests; no payloads or credentials in storage. */
const pending = new Map<string, Promise<Response>>();
let expectedContext:{tenantId:string|null;userId:string}|null=null;
/** Bound to the business and user displayed by the application, not another tab's shared cookie. */
export function setRetryContext(tenantId:string|null,userId:string){expectedContext={tenantId,userId};}
const RETRY_PREFIX = "varchasv:request:";
export function clearRetryStorage(storage: Pick<Storage, "length" | "key" | "removeItem"> | undefined = typeof localStorage === "undefined" ? undefined : localStorage) {
  if (!storage) return;
  try {
    const keys: string[] = [];
    for (let i = 0; i < storage.length; i++) {
      const k = storage.key(i);
      if (k && k.startsWith(RETRY_PREFIX)) keys.push(k);
    }
    for (const k of keys) storage.removeItem(k);
  } catch { /* storage unavailable */ }
}
const canonical = (v: unknown): unknown => Array.isArray(v) ? v.map(canonical) : v && typeof v === "object"
  ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b)).map(([k, x]) => [k, canonical(x)])) : v;
const digest = async (s: string) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s))), n => n.toString(16).padStart(2,"0")).join("");

export async function retryRequest(path: string, init: RequestInit = {}): Promise<Response> {
  const method = (init.method ?? "GET").toUpperCase();
  if (["GET", "HEAD"].includes(method) || path.startsWith("/api/auth/")) return fetch(path, init);
  const expected=expectedContext;
  const actorScoped = method === 'POST' && path === '/api/tenants';
  const meResponse = await fetch("/api/auth/me", {credentials:"same-origin",cache:"no-store"});
  if (!meResponse.ok) return meResponse;
  const me = await meResponse.json() as {tenantId:string|null;user:{id:string}};
  if(expected&&((!actorScoped&&me.tenantId!==expected.tenantId)||me.user.id!==expected.userId))throw new Error('The signed-in business changed. Reload before submitting this document.');
  const headers = new Headers(init.headers);
  const body = typeof init.body === "string" ? (() => { try {return canonical(JSON.parse(init.body));} catch {return init.body;} })() : null;
  if (init.body && typeof init.body !== "string") throw new Error("retry_payload_requires_json");
  const identityTenant = actorScoped ? null : me.tenantId;
  const fingerprint = await digest(JSON.stringify([location.origin,identityTenant,me.user.id,method,path,body]));
  const operation=await digest(JSON.stringify([location.origin,identityTenant,me.user.id,method,path]));
  const active = pending.get(fingerprint);
  if (active) return (await active).clone();
  const run = (async () => {
    const slot = `varchasv:request:${operation}`;
    const acquire = () => {
      const saved=localStorage.getItem(slot);
      if(saved){
        const record=JSON.parse(saved) as {key:string;payload:string};
        if(record.payload!==fingerprint)throw new Error('A previous submission has an unknown outcome. Restore its original contents and retry, or reconcile it before starting another.');
        return record.key;
      }
      const key = crypto.randomUUID();
      localStorage.setItem(slot,JSON.stringify({key,payload:fingerprint}));
      return key;
    };
    const key = navigator.locks ? await navigator.locks.request(slot, acquire) : acquire();
    headers.set("Idempotency-Key",key);
    if (actorScoped) headers.delete('X-Request-Tenant');
    else headers.set("X-Request-Tenant",me.tenantId??'');
    headers.set("X-Request-User",me.user.id);
    const res = await fetch(path,{...init,headers});
    // Headers alone do not prove the response body arrived intact.
    if(res.ok){
      const copy=res.clone();
      if(copy.headers.get('content-type')?.includes('json'))await copy.json();
      else await copy.arrayBuffer();
    }
    // Keep the identity through step-up/passcode prompts, unknown transport outcomes and server failures.
    const responseCode=!res.ok?await res.clone().json().catch(()=>({})) as {error?:string}:{};
    if (res.ok || (res.status >= 400 && res.status < 500 && ![403,408,429].includes(res.status) && responseCode.error!=='idempotency_conflict')) {
      const saved=localStorage.getItem(slot);
      if(saved&&(JSON.parse(saved) as {key:string}).key===key)localStorage.removeItem(slot);
    }
    return res;
  })();
  pending.set(fingerprint,run);
  try {return (await run).clone();} finally {pending.delete(fingerprint);}
}
