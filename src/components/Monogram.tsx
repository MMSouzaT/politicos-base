export function Monogram({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-navy-800 to-navy-950 font-display text-sm font-semibold text-gold-300 ring-1 ring-gold-400/40 ${className}`}
    >
      CA
    </span>
  );
}
