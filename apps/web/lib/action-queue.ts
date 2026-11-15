/** Serialize mutations and keep controls busy until every queued action settles. */
export function createActionQueue(onBusy: (busy: boolean) => void) {
  let tail: Promise<unknown> = Promise.resolve();
  let pending = 0;
  return <T>(action: () => Promise<T>): Promise<T> => {
    if (pending++ === 0) onBusy(true);
    const result = tail.then(action);
    tail = result.catch(() => undefined);
    return result.finally(() => {
      if (--pending === 0) onBusy(false);
    });
  };
}
