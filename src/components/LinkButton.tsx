import { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export function LinkButton({
  href,
  label,
  description,
  icon,
  external = false,
  highlight = false,
}: {
  href: string;
  label: string;
  description?: string;
  icon: ReactNode;
  external?: boolean;
  highlight?: boolean;
}) {
  const Comp = "a";
  return (
    <Comp
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`group flex w-full items-center gap-4 rounded-2xl border px-5 py-4 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover ${
        highlight
          ? "border-gold-400 bg-gold-500 text-navy-950"
          : "border-navy-950/10 bg-white text-navy-950"
      }`}
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
          highlight ? "bg-navy-950/10" : "bg-navy-100 text-navy-800"
        }`}
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1 text-left">
        <span className="font-display block truncate text-sm font-semibold sm:text-base">
          {label}
        </span>
        {description && (
          <span
            className={`block truncate text-xs ${highlight ? "text-navy-950/70" : "text-navy-700/70"}`}
          >
            {description}
          </span>
        )}
      </span>
      <ArrowUpRight
        className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
          highlight ? "text-navy-950/70" : "text-navy-700/50"
        }`}
      />
    </Comp>
  );
}
