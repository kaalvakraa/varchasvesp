import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Every file builds its own businesses against the shared dev database; with the route sweeps
    // running beside them, setting up can take longer than the 10-second default on a laptop.
    hookTimeout: 60_000,
  },
});
