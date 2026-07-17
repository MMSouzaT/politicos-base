import Image from "next/image";

export function PersonPhoto({
  src,
  alt,
  initials,
  legenda = "Espaço reservado para foto oficial",
  className = "",
  priority = false,
}: {
  src?: string | null;
  alt: string;
  initials: string;
  legenda?: string;
  className?: string;
  priority?: boolean;
}) {
  if (src) {
    return (
      <div
        className={`relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-card-hover ${className}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 480px, 100vw"
          className="object-cover"
        />
      </div>
    );
  }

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
        <svg
          aria-hidden
          viewBox="0 0 100 100"
          className="h-24 w-24 text-gold-300/70"
        >
          <circle cx="50" cy="36" r="18" fill="currentColor" opacity="0.35" />
          <path
            d="M14 92c0-22 16-38 36-38s36 16 36 38"
            fill="currentColor"
            opacity="0.35"
          />
        </svg>
        <span className="font-display flex h-16 w-16 items-center justify-center rounded-full border border-gold-400/50 bg-white/5 text-2xl font-semibold text-gold-300 backdrop-blur-sm">
          {initials}
        </span>
        <p className="text-xs font-medium tracking-[0.2em] text-navy-200 uppercase">
          {legenda}
        </p>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950/80 to-transparent"
      />
    </div>
  );
}
