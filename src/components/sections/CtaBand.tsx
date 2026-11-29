import { MapPinned, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { business } from "@/data/business";

export function CtaBand() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="surface-night relative overflow-hidden rounded-[var(--radius-2xl)] px-6 py-12 md:px-14 md:py-16">
          <div className="lane-x absolute inset-x-0 bottom-0" aria-hidden />
          <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="text-section max-w-xl text-balance text-white">
                Randevunuzu bir mesajla oluşturun.
              </h2>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/70">
                WhatsApp&apos;tan yazın ya da arayın; uygun gün ve saati birlikte
                belirleyelim. Form doldurmanız gerekmez.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={business.whatsapp.url} variant="whatsapp" size="lg" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="size-5" aria-hidden />
                  WhatsApp&apos;tan yaz
                </Button>
                <Button href={business.phone.telHref} size="lg" variant="secondary">
                  <Phone className="size-5" aria-hidden />
                  Hemen ara
                </Button>
              </div>
            </div>

            <a
              href={business.address.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-xl border-[3px] border-white bg-brand p-5 text-white transition hover:-translate-y-1"
            >
              <span className="flex items-center gap-2 font-display text-xl font-extrabold">
                <MapPinned className="size-5" aria-hidden />
                Yol tarifi al
              </span>
              <span className="mt-2 block text-sm leading-relaxed text-white/80">
                {business.address.full}
              </span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
