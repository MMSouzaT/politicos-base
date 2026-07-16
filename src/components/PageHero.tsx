import { ReactNode } from "react";
import { Container } from "./Container";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-institutional-gradient relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent"
      />
      <Container className="relative">
        <p className="font-display text-sm font-semibold tracking-[0.2em] text-gold-400 uppercase">
          {eyebrow}
        </p>
        <h1 className="font-display text-balance mt-4 max-w-3xl text-4xl font-semibold text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-100">
          {description}
        </p>
        {children}
      </Container>
    </section>
  );
}
