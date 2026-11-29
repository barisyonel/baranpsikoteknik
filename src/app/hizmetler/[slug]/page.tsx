import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, FileText, MapPin, MessageCircle, Phone } from "lucide-react";
import { Illustration, type IllustrationName } from "@/components/illustrations/Illustration";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, serviceSchema } from "@/components/seo/schemas";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { VerificationNote } from "@/components/ui/VerificationNote";
import { business } from "@/data/business";
import { getServiceBySlug, serviceCategories, services, serviceWhatsappUrl } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    title: `${service.title} | Tarsus`,
    description: service.shortDescription,
    path: `/hizmetler/${service.slug}`,
  });
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-border pt-10">
      <h2 className="font-display text-[1.9rem] font-extrabold">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const whatsapp = serviceWhatsappUrl(business.whatsapp.href, service);
  const related = services
    .filter((s) => s.slug !== service.slug && s.category !== "destek")
    .sort((a, b) => Number(b.category === service.category) - Number(a.category === service.category))
    .slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Anasayfa", path: "/" },
            { name: "Hizmetler", path: "/hizmetler" },
            { name: service.title, path: `/hizmetler/${service.slug}` },
          ]),
          serviceSchema(service),
        ]}
      />
      <PageHero
        eyebrow={serviceCategories[service.category].title}
        title={service.title}
        description={service.shortDescription}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={whatsapp} size="lg" target="_blank" rel="noopener noreferrer">
            <MessageCircle className="size-5" aria-hidden />
            WhatsApp&apos;tan randevu al
          </Button>
          <Button
            href={business.phone.telHref}
            size="lg"
            variant="ghost"
            className="text-white ring-1 ring-white/25 hover:bg-white/10"
          >
            <Phone className="size-5" aria-hidden />
            {business.phone.display}
          </Button>
        </div>
      </PageHero>

      <section className="py-14 md:py-20">
        <Container className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-16">
          <div className="space-y-10">
            <p className="max-w-[62ch] text-lg leading-relaxed text-ink/85">{service.description}</p>

            <Block title="Kimler için?">
              <ul className="grid gap-3 sm:grid-cols-2">
                {service.audience.map((item) => (
                  <li key={item} className="flex gap-3 rounded-xl bg-white p-4 ring-1 ring-border">
                    <Check className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Block>

            {service.measures.length ? (
              <Block title="Neler değerlendirilir?">
                <ul className="flex flex-wrap gap-2">
                  {service.measures.map((m) => (
                    <li key={m} className="rounded-lg bg-ink px-4 py-2 font-semibold text-white">
                      {m}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 max-w-[62ch] text-secondary">
                  Testler bilgisayar ortamında yapılır, nasıl yapılacağı başlamadan
                  önce gösterilir. Sonuçlar psikolog tarafından değerlendirilir.
                </p>
              </Block>
            ) : null}

            <Block title="Nasıl ilerler?">
              <ol className="relative space-y-6">
                <div className="lane-y absolute bottom-4 left-[1.15rem] top-4" aria-hidden />
                {service.steps.map((step, i) => (
                  <li key={step.title} className="relative grid grid-cols-[2.5rem_1fr] gap-4">
                    <span className="relative z-10 grid size-10 place-items-center rounded-lg bg-ink font-display font-extrabold text-white ring-4 ring-bg">
                      {i + 1}
                    </span>
                    <div className="pt-1.5">
                      <h3 className="font-display text-xl font-extrabold">{step.title}</h3>
                      <p className="mt-1 leading-relaxed text-secondary">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Block>

            {service.documents.length ? (
              <Block title="Yanınızda getirin">
                <ul className="space-y-2.5">
                  {service.documents.map((d) => (
                    <li key={d} className="flex items-center gap-3">
                      <FileText className="size-5 shrink-0 text-brand" aria-hidden />
                      {d}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-secondary">
                  Gözlük veya lens kullanıyorsanız yanınızda bulundurun. Kesin evrak
                  listesini randevu alırken teyit edebilirsiniz.
                </p>
              </Block>
            ) : null}

            {service.faqs.length ? (
              <Block title="Sık sorulanlar">
                <Accordion items={service.faqs} />
              </Block>
            ) : null}

            {service.needsVerification ? (
              <VerificationNote
                note={
                  service.verificationNote ??
                  "Mevzuat kapsamı ve belge gereklilikleri işletme tarafından doğrulanmalıdır."
                }
              />
            ) : null}
          </div>

          <aside className="space-y-4 lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-[var(--radius-xl)] bg-white ring-1 ring-border">
              <div className="bg-sky px-6 pt-6">
                <span className="grid size-12 place-items-center rounded-xl bg-brand text-white">
                  <ServiceIcon name={service.icon} className="size-6" />
                </span>
                <Illustration
                  name={service.illustration as IllustrationName}
                  className="mt-2 h-36 w-full"
                />
              </div>
              <div className="p-6">
                <p className="font-display text-xl font-extrabold">Randevu oluşturun</p>
                <p className="mt-1 text-sm text-secondary">
                  Mesajınızda hizmet adı hazır gelir; gün ve saati birlikte belirleriz.
                </p>
                <div className="mt-5 grid gap-2.5">
                  <Button href={whatsapp} variant="whatsapp" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="size-4" aria-hidden />
                    WhatsApp&apos;tan yaz
                  </Button>
                  <Button href={business.phone.telHref} variant="secondary">
                    <Phone className="size-4" aria-hidden />
                    {business.phone.display}
                  </Button>
                </div>
                <a
                  href={business.address.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex gap-2.5 border-t border-border pt-5 text-sm text-secondary hover:text-ink"
                >
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                  {business.address.full}
                </a>
              </div>
            </div>
          </aside>
        </Container>
      </section>

      <section className="border-t border-border bg-white py-14 md:py-20">
        <Container>
          <h2 className="text-section">Diğer hizmetler</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/hizmetler/${s.slug}`}
                  className="group flex h-full items-start gap-4 rounded-[var(--radius-xl)] border border-border p-5 transition hover:border-brand/40"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sky text-brand">
                    <ServiceIcon name={s.icon} className="size-5" />
                  </span>
                  <span>
                    <span className="flex items-center gap-1 font-display text-lg font-extrabold">
                      {s.shortTitle}
                      <ArrowUpRight className="size-4 text-brand opacity-0 transition group-hover:opacity-100" aria-hidden />
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-secondary">{s.shortDescription}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/hizmetler" className="mt-8 inline-flex items-center gap-1.5 font-semibold text-brand underline underline-offset-4">
            Tüm hizmetler
          </Link>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
