import clsx, { type ClassValue } from "clsx";
import type { ButtonHTMLAttributes, ComponentType, InputHTMLAttributes, ReactNode, Ref, SelectHTMLAttributes } from "react";
import { PrintButton } from "./sales/PrintButton";
import { twMerge } from "tailwind-merge";

/** Later classes win over earlier ones (so `className="w-44"` overrides the default `w-full`). */
const cn = (...c: ClassValue[]) => twMerge(clsx(c));

/**
 * Buttons. Primary is the brand gradient with a soft coloured glow; outline is a soft-UI key that rises from the
 * surface and sinks when pressed; ghost is text only; danger is the red gradient.
 */
export function Button({ variant = "primary", className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "outline" | "danger" }) {
  return (
    <button
      className={cn(
        "relative inline-flex h-9 items-center justify-center gap-2 rounded-md px-3.5 text-[0.9286rem] font-semibold whitespace-nowrap",
        "transition-[transform,box-shadow,background-color,color] duration-150 ease-out active:translate-y-px",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
        variant === "primary" && "bg-grad-primary text-white shadow-[0_6px_16px_-4px_rgb(59_85_230/0.55),inset_0_1px_0_rgb(255_255_255/0.25)] hover:brightness-110 hover:shadow-[0_10px_22px_-6px_rgb(59_85_230/0.6),inset_0_1px_0_rgb(255_255_255/0.25)] active:brightness-95",
        variant === "outline" && "neu-sm text-text hover:text-primary active:neu-pressed",
        variant === "ghost" && "text-muted hover:bg-surface-2 hover:text-text active:neu-pressed",
        variant === "danger" && "bg-[linear-gradient(135deg,#e5484d,#c0262d)] text-white shadow-[0_6px_16px_-4px_rgb(192_38_45/0.5)] hover:brightness-110",
        className,
      )}
      {...props}
    />
  );
}

/** A field sinks into the surface (soft-UI well) and keeps a real 3:1 edge; focus adds a soft indigo halo. */
const fieldClass =
  "h-9 w-full rounded-md border border-border-input/80 bg-bg px-3 text-[0.9286rem] text-text shadow-neu-inset placeholder:text-faint transition-[border-color,box-shadow] duration-150 hover:border-border-input focus:border-ring focus:shadow-[var(--neu-inset),0_0_0_3px_color-mix(in_oklab,var(--ring)_28%,transparent)] focus:outline-none disabled:bg-surface-2 disabled:text-muted disabled:shadow-none aria-invalid:border-danger";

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

/** A form field: the label sits small and quiet above its control. */
export function Field({ label, hint, error, children, htmlFor }: { label: ReactNode; hint?: ReactNode; error?: ReactNode; children: ReactNode; htmlFor?: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-[0.8571rem] font-medium text-muted">{label}</label>
      {children}
      {error ? <p className="text-xs font-medium text-danger">{error}</p> : hint ? <p className="text-xs text-muted">{hint}</p> : null}
    </div>
  );
}

/**
 * A work surface. `raised` (default) is soft-UI: it rises out of the canvas. `glass` is frosted, for panels
 * that sit over imagery or the aurora (heroes, summaries), never behind a form.
 */
export function Card({ className, children, id, tone = "raised" }: { className?: string; children: ReactNode; id?: string; tone?: "raised" | "glass" | "inset" }) {
  return (
    <section id={id} className={cn(
      "rounded-xl p-5",
      tone === "raised" && "neu",
      tone === "glass" && "glass border",
      tone === "inset" && "neu-inset",
      className,
    )}>{children}</section>
  );
}

/**
 * A page's title line. Reports pass an icon (a gradient tile beside the title) and `print` for a Print button;
 * filters and buttons hide on paper.
 */
export function PageHeader({ title, subtitle, actions, icon: Icon, print = false }: {
  title: ReactNode; subtitle?: ReactNode; actions?: ReactNode; icon?: ComponentType<{ className?: string }>; print?: boolean;
}) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div className="flex min-w-0 items-center gap-3.5">
        {Icon ? (
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-grad-brand text-white shadow-[0_8px_20px_-6px_rgb(59_85_230/0.55),inset_0_1px_0_rgb(255_255_255/0.3)] print:hidden">
            <Icon className="size-[1.4rem]" aria-hidden />
          </span>
        ) : null}
        <div className="min-w-0">
          <h1 className="text-[1.6rem] leading-tight font-bold tracking-tight text-text">{title}</h1>
          {subtitle ? <p className="mt-1 max-w-[80ch] text-[0.9286rem] text-muted">{subtitle}</p> : null}
        </div>
      </div>
      {actions || print ? <div className="flex flex-wrap items-center gap-2 print:hidden">{actions}{print ? <PrintButton /> : null}</div> : null}
    </header>
  );
}

export function Alert({ children }: { children: ReactNode }) {
  return <div role="alert" className="rounded-lg border border-danger/25 bg-danger-soft px-3.5 py-2.5 text-sm font-medium text-danger">{children}</div>;
}

/** A status tag: a soft pill with a leading dot, so status never rides on colour alone (the label always shows). */
export function Badge({ tone = "neutral", children, className }: { tone?: "neutral" | "success" | "warning" | "danger" | "info" | "teal"; children: ReactNode; className?: string }) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-semibold whitespace-nowrap",
      "before:size-1.5 before:shrink-0 before:rounded-full before:bg-current before:opacity-80 before:content-['']",
      tone === "neutral" && "border-border bg-surface-2 text-muted",
      tone === "success" && "border-success/25 bg-success-soft text-success",
      tone === "warning" && "border-accent/25 bg-accent-soft text-accent",
      tone === "danger" && "border-danger/25 bg-danger-soft text-danger",
      tone === "info" && "border-primary/25 bg-primary-soft text-primary",
      tone === "teal" && "border-teal/25 bg-teal-soft text-teal",
      className,
    )}>{children}</span>
  );
}

/** A KPI tile: label, a large figure, and an optional note; rises like a card and lifts on hover when it links. */
export function Stat({ label, value, note, icon: Icon, tone = "primary", alarm = false, className }: {
  label: ReactNode; value: ReactNode; note?: ReactNode; icon?: ComponentType<{ className?: string }>;
  tone?: "primary" | "teal" | "accent" | "danger" | "success"; alarm?: boolean; className?: string;
}) {
  const chip = {
    primary: "bg-primary-soft text-primary", teal: "bg-teal-soft text-teal", accent: "bg-accent-soft text-accent",
    danger: "bg-danger-soft text-danger", success: "bg-success-soft text-success",
  }[tone];
  return (
    <div className={cn("neu flex min-w-0 flex-col gap-1.5 rounded-xl p-4", className)}>
      <div className="flex items-center gap-2.5">
        {Icon ? <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg", chip)}><Icon className="size-4" aria-hidden /></span> : null}
        <span className="truncate text-[0.8125rem] font-semibold tracking-wide text-muted uppercase">{label}</span>
      </div>
      <div className="text-[1.6rem] leading-tight font-bold tracking-tight">{value}</div>
      {note ? <div className={cn("truncate text-[0.8571rem]", alarm ? "font-semibold text-danger" : "text-muted")}>{note}</div> : null}
    </div>
  );
}
