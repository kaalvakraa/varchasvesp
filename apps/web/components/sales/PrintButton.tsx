"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button onClick={() => window.print()} className="inline-flex h-9 items-center gap-2 rounded-md border border-black/30 px-3 text-sm hover:bg-black/5">
      <Printer className="size-4" aria-hidden />Print
    </button>
  );
}
