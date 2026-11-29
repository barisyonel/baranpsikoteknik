import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Illustration } from "@/components/illustrations/Illustration";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";

export function WhatIs() {
  return (
    <section className="py-20 md:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <Reveal className="relative">
          <div className="absolute -left-6 -top-8 h-40 w-40 rounded-full bg-sky/60 blur-2xl" />
          <div className="absolute -bottom-10 right-4 h-36 w-36 rounded-full bg-soft-mint/50 blur-2xl" />
          <Illustration name="meaning" className="relative z-10 h-auto w-full" />
        </Reveal>

        <Reveal delay={0.06}>
          <p className="eyebrow">Psikoteknik nedir?</p>
          <h2 className="text-section mt-4 max-w-[16ch] text-balance text-primary-dark">
            Sadece bir belge değil — güvenli sürüş için bir adım.
          </h2>
          <p className="text-lede mt-5 max-w-lg">
            Dikkat, tepki hızı, görsel algı ve el-göz koordinasyonu gibi beceriler
            bilgisayar destekli testlerle incelenir. Amacımız süreci anlaşılır
            kılmak ve kaygıyı azaltmak.
          </p>

          <div className="mt-8 space-y-4 border-l-2 border-primary-green/25 pl-5">
            {[
              "Bilişsel ve psikomotor becerilere odaklanır",
              "Sakin, bilgisayar destekli değerlendirme ortamı",
              "Öncesinde sade ve net bilgilendirme",
            ].map((line) => (
              <p key={line} className="text-sm leading-relaxed text-primary-dark/85 md:text-base">
                {line}
              </p>
            ))}
          </div>

          <Link
            href="/psikoteknik-nedir"
            className="mt-9 inline-flex items-center gap-2 font-display text-sm font-bold text-primary-green transition hover:gap-3"
          >
            Detaylı bilgi
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
