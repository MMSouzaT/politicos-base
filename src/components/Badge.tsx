import { ReactNode } from "react";

const variants = {
  gold: "bg-gold-100 text-gold-600 ring-1 ring-inset ring-gold-300/70",
  navy: "bg-navy-100 text-navy-800 ring-1 ring-inset ring-navy-100",
  emerald: "bg-emerald-100 text-emerald-700 ring-1 ring-inset ring-emerald-100",
  outline: "bg-white/5 text-white ring-1 ring-inset ring-white/25",
  neutral: "bg-black/5 text-ink ring-1 ring-inset ring-black/10",
};

export function Badge({
  children,
  variant = "navy",
  className = "",
}: {
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
