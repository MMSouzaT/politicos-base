import Link from "next/link";
import { ReactNode } from "react";
import { Container } from "./Container";

export function CTASection({
  eyebrow,
  title,
  description,
  primary,
  secondary,
}: {
  eyebrow: string;
  title: string;
  description: string;
  primary: { href: string; label: string; external?: boolean };
  secondary?: { href: string; label: string; external?: boolean };
}) {
  const renderLink = (
    link: { href: string; label: string; external?: boolean },
    className: string,
    icon?: ReactNode
  ) =>
    link.external ? (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
        {link.label}
        {icon}
      </a>
    ) : (
      <Link href={link.href} className={className}>
        {link.label}
        {icon}
      </Link>
    );

  return (
    <section className="bg-institutional-gradient relative overflow-hidden py-16 sm:py-20">
      <Container className="relative text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-gold-400 uppercase">{eyebrow}</p>
        <h2 className="font-display text-balance mx-auto mt-3 max-w-2xl text-3xl font-semibold text-white sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-navy-100">{description}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {renderLink(
            primary,
            "inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-semibold text-navy-950 shadow-card transition-colors hover:bg-gold-400 sm:w-auto"
          )}
          {secondary &&
            renderLink(
              secondary,
              "inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
            )}
        </div>
      </Container>
    </section>
  );
}
