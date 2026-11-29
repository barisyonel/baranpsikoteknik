import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { Container } from "@/components/ui/Container";
import { services } from "@/data/services";

export function ServicesPreview() {
  const items = services.filter((s) => s.category !== "destek");
  return (
    <section className="bg-bg py-20 md:py-28">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Hizmetler</p>
            <h2 className="text-section mt-4 text-balance">Kimler için rapor hazırlıyoruz?</h2>
            <p className="text-lede mt-4">
              Durumunuza uygun hizmeti seçin; kimleri kapsadığını, nasıl
              ilerlediğini ve ne getirmeniz gerektiğini görün.
            </p>
          </div>
          <Link
            href="/hizmetler"
            className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
          >
            Tüm hizmetler
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((s, i) => (
            <li key={s.slug} className={i === 0 ? "sm:col-span-2 lg:row-span-2" : undefined}>
              <Link
                href={`/hizmetler/${s.slug}`}
                className={
                  i === 0
                    ? "surface-night group flex h-full flex-col justify-between rounded-[var(--radius-xl)] p-7"
                    : "group flex h-full flex-col rounded-[var(--radius-xl)] border border-border bg-white p-5 transition hover:border-brand/40 hover:shadow-[var(--shadow-soft)]"
                }
              >
                <span
                  className={
                    i === 0
                      ? "grid size-14 place-items-center rounded-xl bg-signal text-ink"
                      : "grid size-11 place-items-center rounded-xl bg-sky text-brand transition group-hover:bg-brand group-hover:text-white"
                  }
                >
                  <ServiceIcon name={s.icon} className={i === 0 ? "size-7" : "size-5"} />
                </span>
                <span className={i === 0 ? "mt-10 block" : "mt-4 block"}>
                  <span
                    className={
                      i === 0
                        ? "block font-display text-4xl font-extrabold leading-none text-white [font-stretch:76%]"
                        : "block font-display text-xl font-extrabold leading-tight"
                    }
                  >
                    {s.shortTitle}
                  </span>
                  <span className={i === 0 ? "mt-3 block max-w-md text-white/70" : "mt-1.5 block text-sm leading-relaxed text-secondary"}>
                    {s.shortDescription}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
