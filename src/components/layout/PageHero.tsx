import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("surface-night relative pb-16 pt-14 md:pb-24 md:pt-20", className)}>
      <Container className="max-w-4xl">
        {eyebrow ? <p className="eyebrow text-soft-mint!">{eyebrow}</p> : null}
        <h1 className="text-display mt-4 max-w-[20ch] text-balance text-white">{title}</h1>
        {description ? <div className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">{description}</div> : null}
        {children}
      </Container>
      <div className="lane-x absolute inset-x-0 bottom-0" aria-hidden />
    </section>
  );
}
