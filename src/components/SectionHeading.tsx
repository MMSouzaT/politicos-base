import { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  action?: ReactNode;
}) {
  const eyebrowColor = tone === "dark" ? "text-gold-400" : "text-gold-600";
  const titleColor = tone === "dark" ? "text-white" : "text-navy-950";
  const descriptionColor = tone === "dark" ? "text-navy-100/80" : "text-navy-700/80";

  return (
    <div
      className={`flex flex-col gap-4 ${
        align === "center" ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between"
      }`}
    >
      <div className={align === "center" ? "max-w-2xl" : "max-w-2xl"}>
        <p className={`text-sm font-semibold tracking-[0.2em] uppercase ${eyebrowColor}`}>
          {eyebrow}
        </p>
        <h2 className={`font-display text-balance mt-2 text-3xl font-semibold sm:text-4xl ${titleColor}`}>
          {title}
        </h2>
        {description && (
          <p className={`mt-3 text-base leading-relaxed ${descriptionColor}`}>{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
