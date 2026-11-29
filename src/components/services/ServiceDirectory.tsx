import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { serviceCategories, servicesByCategory } from "@/data/services";
import type { ServiceCategory } from "@/types";

const order: ServiceCategory[] = ["surucu", "ozel-durum", "destek"];

/** Hizmetleri kategoriye göre gruplu, tabela kartları halinde listeler. */
export function ServiceDirectory({ headingLevel = "h2" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <div className="space-y-14">
      {order.map((category) => {
        const items = servicesByCategory(category);
        if (!items.length) return null;
        const meta = serviceCategories[category];
        return (
          <section key={category} aria-labelledby={`cat-${category}`}>
            <div className="flex flex-col gap-1 border-b border-border pb-4 md:flex-row md:items-end md:justify-between">
              <Heading id={`cat-${category}`} className="font-display text-2xl font-extrabold md:text-[1.9rem]">
                {meta.title}
              </Heading>
              <p className="text-secondary">{meta.description}</p>
            </div>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/hizmetler/${service.slug}`}
                    className="group flex h-full flex-col rounded-[var(--radius-xl)] border border-border bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-[var(--shadow-soft)]"
                  >
                    <span className="grid size-12 place-items-center rounded-xl bg-brand text-white transition group-hover:bg-ink">
                      <ServiceIcon name={service.icon} className="size-6" />
                    </span>
                    <span className="mt-5 font-display text-[1.45rem] font-extrabold leading-tight [font-stretch:82%]">
                      {service.shortTitle}
                    </span>
                    <span className="mt-2 flex-1 leading-relaxed text-secondary">
                      {service.shortDescription}
                    </span>
                    <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-brand">
                      Detayları gör
                      <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
