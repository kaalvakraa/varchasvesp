/** A timeout for an external call. Keep the callback free of database writes. */
export function withTimeout<T>(run: (signal: AbortSignal) => Promise<T>, milliseconds: number): Promise<T> {
  const timer = new AbortController();
  return new Promise<T>((resolve, reject) => {
    const timeout = setTimeout(() => {
      timer.abort();
      reject(new Error("provider_timeout"));
    }, milliseconds);
    Promise.resolve().then(() => run(timer.signal)).then(resolve, reject).finally(() => clearTimeout(timeout));
  });
}

export class CircuitBreaker {
  private failed = 0;
  private retryAt = 0;
  private active = 0;

  constructor(private readonly limit: number, private readonly cooldown: number, private readonly maxConcurrent: number, private readonly clock = Date.now) {}

  get state(): "closed" | "open" | "half_open" {
    if (this.failed < this.limit) return "closed";
    return this.clock() < this.retryAt ? "open" : "half_open";
  }

  enter(): boolean {
    if (this.state === "open" || this.active >= (this.state === "half_open" ? 1 : this.maxConcurrent)) return false;
    this.active++;
    return true;
  }

  finish(available: boolean): void {
    this.active--;
    if (available) {
      this.failed = 0;
      this.retryAt = 0;
    } else if (++this.failed >= this.limit) {
      this.retryAt = this.clock() + this.cooldown;
    }
  }
}
