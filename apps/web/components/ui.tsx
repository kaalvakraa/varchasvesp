import clsx, { type ClassValue } from "clsx";
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, Ref, SelectHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

/** Later classes win over earlier ones (so `className="w-44"` overrides the default `w-full`). */
const cn = (...c: ClassValue[]) => twMerge(clsx(c));

export function Button({ variant = "primary", className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "outline" | "danger" }) {
  return (
    <button
      className={cn(
        "inline-flex h-9 items-center justify-center gap-2 rounded-lg px-3.5 text-sm font-medium transition-[background-color,transform] active:translate-y-px",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-55",
        variant === "primary" && "bg-primary text-on-primary hover:bg-primary-hover",
        variant === "outline" && "border border-border bg-surface text-text hover:border-primary/35 hover:bg-surface-2",
        variant === "ghost" && "text-muted hover:bg-surface-2 hover:text-text",
        variant === "danger" && "bg-danger text-on-danger hover:opacity-90",
        className,
      )}
      {...props}
    />
  );
}

const fieldClass =
  "h-9 w-full rounded-lg border border-border bg-surface px-3 text-sm text-text shadow-[inset_0_1px_0_rgb(0_0_0/0.02)] placeholder:text-muted/70 hover:border-primary/30 focus:border-ring focus:outline-3 focus:outline-ring/20 disabled:bg-surface-2 disabled:text-muted aria-invalid:border-danger";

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

export function Field({ label, hint, error, children, htmlFor }: { label: ReactNode; hint?: ReactNode; error?: ReactNode; children: ReactNode; htmlFor?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-[0.8125rem] font-medium text-text">{label}</label>
      {children}
      {error ? <p className="text-xs text-danger">{error}</p> : hint ? <p className="text-xs text-muted">{hint}</p> : null}
    </div>
  );
}

export function Card({ className, children, id }: { className?: string; children: ReactNode; id?: string }) {
  return <section id={id} className={cn("rounded-xl border border-border bg-surface p-5 shadow-[0_1px_0_rgb(22_28_58/0.03)]", className)}>{children}</section>;
}

export function PageHeader({ title, subtitle, actions }: { title: ReactNode; subtitle?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
      <div className="min-w-0">
        <h1 className="text-[1.75rem] leading-tight font-semibold sm:text-[2rem]">{title}</h1>
        {subtitle ? <p className="mt-1.5 max-w-[68ch] text-[0.9375rem] text-muted">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </header>
  );
}

export function Alert({ children }: { children: ReactNode }) {
  return <div role="alert" className="rounded-lg border border-danger/25 bg-danger-soft px-3 py-2 text-sm text-danger">{children}</div>;
}
