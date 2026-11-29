import { Instagram, MapPinned, MessageCircle, Phone } from "lucide-react";
import { Illustration } from "@/components/illustrations/Illustration";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/components/seo/schemas";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { business } from "@/data/business";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "İletişim",
  description:
    "Baran Psikoteknik iletişim: telefon, WhatsApp, adres ve yol tarifi. Tarsus / Mersin psikoteknik randevu.",
  path: "/iletisim",
});

export default function IletisimPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Anasayfa", path: "/" },
          { name: "İletişim", path: "/iletisim" },
        ])}
      />
      <PageHero
        eyebrow="İletişim"
        title="Randevu ve bilgi için bize ulaşın"
        description="Çalışma saatleri ve fiyat bilgisi bu sürümde yer almaz; güncel bilgi için telefon veya WhatsApp tercih edin."
      />
      <section className="py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <a
              href={business.phone.telHref}
              className="flex items-start gap-4 rounded-[1.5rem] bg-white p-5 hairline transition hover:shadow-[var(--shadow-soft)]"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-sage text-primary-green">
                <Phone className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block text-sm text-secondary">Telefon</span>
                <span className="font-display text-xl font-bold">{business.phone.display}</span>
              </span>
            </a>
            <a
              href={business.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 rounded-[1.5rem] bg-white p-5 hairline transition hover:shadow-[var(--shadow-soft)]"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-[#E8F8EE] text-[#1FAF5A]">
                <MessageCircle className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block text-sm text-secondary">WhatsApp</span>
                <span className="font-display text-xl font-bold">Randevu mesajı gönder</span>
              </span>
            </a>
            <div className="flex items-start gap-4 rounded-[1.5rem] bg-white p-5 hairline">
              <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-peach/60 text-primary-dark">
                <MapPinned className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-sm text-secondary">Adres</p>
                <p className="mt-1 font-medium leading-relaxed">{business.address.full}</p>
              </div>
            </div>
            <a
              href={business.social.instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 rounded-[1.5rem] bg-white p-5 hairline transition hover:shadow-[var(--shadow-soft)]"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-lavender/70 text-primary-dark">
                <Instagram className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block text-sm text-secondary">Instagram</span>
                <span className="font-display text-xl font-bold">
                  {business.social.instagram.handle}
                </span>
              </span>
            </a>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href={business.whatsapp.url} variant="whatsapp" target="_blank" rel="noopener noreferrer">
                WhatsApp&apos;tan Randevu Al
              </Button>
              <Button
                href={business.address.mapsHref}
                variant="secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Yol Tarifi Al
              </Button>
            </div>
          </div>
          <div className="rounded-[var(--radius-xl)] bg-soft-mint/40 p-6">
            <Illustration name="phone" className="h-auto w-full" />
            <p className="mt-4 text-sm text-secondary">
              Form üzerinden sağlık verisi toplanmaz. Randevu talepleri telefon ve
              WhatsApp ile yönlendirilir.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
