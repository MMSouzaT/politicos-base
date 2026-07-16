export function PortraitPlaceholder({ className = "" }: { className?: string }) {
  return (
    <div
      className={`bg-institutional-gradient relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-card-hover ${className}`}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(201,162,39,0.12) 0px, rgba(201,162,39,0.12) 2px, transparent 2px, transparent 26px)",
        }}
      />
      <div className="relative flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
        <span className="font-display flex h-28 w-28 items-center justify-center rounded-full border border-gold-400/50 bg-white/5 text-4xl font-semibold text-gold-300 backdrop-blur-sm">
          CA
        </span>
        <p className="text-xs font-medium tracking-[0.2em] text-navy-200 uppercase">
          Espaço reservado para foto oficial
        </p>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950/80 to-transparent"
      />
    </div>
  );
}
