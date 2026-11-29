import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Illustration, type IllustrationName } from "@/components/illustrations/Illustration";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { processSteps } from "@/data/process";

/** Adımlar gerçek bir sıra olduğu için numaralı; aralarını yol şeridi bağlar. */
export function Process() {
  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow">Süreç</p>
            <h2 className="text-section mt-4 text-balance">Randevudan sonuca dört adım</h2>
            <p className="text-lede mt-5 max-w-md">
              Gelmeden önce ne olacağını bilin. Rapor detayları işletme
              uygulamasına göre değişebilir.
            </p>
            <Link
              href="/degerlendirme-sureci"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
            >
              Süreci detaylı incele
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </Reveal>

          <ol className="relative">
            <div className="lane-y absolute bottom-10 left-[1.4rem] top-6 bg-[length:4px_36px]" aria-hidden />
            {processSteps.map((step) => (
              <li key={step.id} className="relative grid grid-cols-[3rem_1fr] gap-5 pb-12 last:pb-0 md:gap-8">
                <span className="relative z-10 grid size-12 place-items-center rounded-xl bg-ink font-display text-lg font-extrabold text-white ring-8 ring-white">
                  {Number(step.number)}
                </span>
                <Reveal className="grid items-center gap-5 rounded-2xl border border-border bg-bg p-5 sm:grid-cols-[1fr_9rem] md:p-6">
                  <div>
                    <h3 className="font-display text-2xl font-extrabold">{step.title}</h3>
                    <p className="mt-2 leading-relaxed text-secondary">{step.description}</p>
                  </div>
                  <Illustration
                    name={step.illustration as IllustrationName}
                    className="hidden h-24 w-full sm:block"
                  />
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
