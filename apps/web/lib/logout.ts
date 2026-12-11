import { clearRetryStorage } from "./retry-request";

export type LogoutStorage = Pick<Storage, "length" | "key" | "removeItem"> | undefined;

/** Calls the logout API, clears retry storage only when the server confirms, and surfaces failures instead of redirecting. */
export async function performLogout(
  fetchFn: (input: string, init?: RequestInit) => Promise<Response>,
  storage: LogoutStorage,
  onSuccess: () => void,
  onError: () => void,
): Promise<boolean> {
  try {
    const res = await fetchFn("/api/auth/logout", { method: "POST" });
    if (!res.ok) {
      onError();
      return false;
    }
    clearRetryStorage(storage);
    onSuccess();
    return true;
  } catch {
    onError();
    return false;
  }
}
