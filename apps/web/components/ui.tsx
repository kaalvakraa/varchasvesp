import clsx, { type ClassValue } from "clsx";
import type { ButtonHTMLAttributes, ComponentType, InputHTMLAttributes, ReactNode, Ref, SelectHTMLAttributes } from "react";
import { PrintButton } from "./sales/PrintButton";
import { twMerge } from "tailwind-merge";

/** Later classes win over earlier ones (so `className="w-44"` overrides the default `w-full`). */
const cn = (...c: ClassValue[]) => twMerge(clsx(c));

export function Button({ variant = "primary", className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "outline" | "danger" }) {
  return (
    <button
      className={cn(
        "inline-flex h-9 items-center justify-center gap-2 rounded-lg px-3 text-[0.9286rem] font-semibold whitespace-nowrap transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
        variant === "primary" && "bg-primary text-on-primary shadow-raised hover:bg-primary-hover",
        variant === "outline" && "border border-border bg-surface text-text hover:bg-surface-3 hover:border-border-strong",
        variant === "ghost" && "text-muted hover:bg-surface-2 hover:text-text",
        variant === "danger" && "bg-danger text-on-danger hover:opacity-90",
        className,
      )}
      {...props}
    />
  );
}

const fieldClass =
  "h-9 w-full rounded-lg border border-border-input bg-surface px-2.5 text-[0.9286rem] text-text shadow-inset placeholder:text-faint hover:border-text/50 focus:border-ring focus:shadow-[inset_0_0_0_1px_var(--ring)] focus:outline-none disabled:bg-surface-2 disabled:text-muted aria-invalid:border-danger";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement> & { ref?: Ref<HTMLInputElement> }) {
  return <input className={cn(fieldClass, className)} {...props} />;
}

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn(fieldClass, "pr-8", className)} {...props}>
      {children}
    </select>
  );
}

/** A form field: the label sits small and quiet above its control, per the design system. */
export function Field({ label, hint, error, children, htmlFor }: { label: ReactNode; hint?: ReactNode; error?: ReactNode; children: ReactNode; htmlFor?: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <label htmlFor={htmlFor} className="text-[0.8571rem] font-medium text-muted">{label}</label>
      {children}
      {error ? <p className="text-xs text-danger">{error}</p> : hint ? <p className="text-xs text-muted">{hint}</p> : null}
    </div>
  );
}

/** An opaque work surface: tables and forms never sit behind translucent glass. */
export function Card({ className, children, id }: { className?: string; children: ReactNode; id?: string }) {
  return <section id={id} className={cn("rounded-xl border border-border bg-surface p-4", className)}>{children}</section>;
}

/**
 * A page's title line. Reports pass an icon (a navy tile beside the title, as the design shows) and
 * `print` for a Print button; filters and buttons hide on paper.
 */
export function PageHeader({ title, subtitle, actions, icon: Icon, print = false }: {
  title: ReactNode; subtitle?: ReactNode; actions?: ReactNode; icon?: ComponentType<{ className?: string }>; print?: boolean;
}) {
  return (
    <header className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div className="flex min-w-0 items-center gap-3">
        {Icon ? <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary shadow-raised print:hidden"><Icon className="size-[1.35rem]" aria-hidden /></span> : null}
        <div className="min-w-0">
          <h1 className="text-[1.4286rem] leading-tight font-semibold text-text">{title}</h1>
          {subtitle ? <p className="mt-1 max-w-[80ch] text-[0.9286rem] text-muted">{subtitle}</p> : null}
        </div>
      </div>
      {actions || print ? <div className="flex flex-wrap items-center gap-2 print:hidden">{actions}{print ? <PrintButton /> : null}</div> : null}
    </header>
  );
}

export function Alert({ children }: { children: ReactNode }) {
  return <div role="alert" className="rounded-md border border-danger/25 bg-danger-soft px-3 py-2 text-sm text-danger">{children}</div>;
}

/** A status tag: square-ish corners so compound labels keep their width. */
export function Badge({ tone = "neutral", children, className }: { tone?: "neutral" | "success" | "warning" | "danger" | "info" | "teal"; children: ReactNode; className?: string }) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1 rounded-[3px] border px-1.5 py-px text-xs font-semibold whitespace-nowrap",
      tone === "neutral" && "border-border bg-surface-2 text-muted",
      tone === "success" && "border-success/30 bg-success-soft text-success",
      tone === "warning" && "border-accent/30 bg-accent-soft text-accent",
      tone === "danger" && "border-danger/30 bg-danger-soft text-danger",
      tone === "info" && "border-primary/30 bg-primary-soft text-primary",
      tone === "teal" && "border-teal/30 bg-teal-soft text-teal",
      className,
    )}>{children}</span>
  );
}
