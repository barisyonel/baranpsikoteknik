import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Illustration } from "@/components/illustrations/Illustration";

const reasons = [
  {
    title: "Anlaşılır süreç bilgilendirmesi",
    text: "Ne olacağını önceden bilmek kaygıyı azaltır. Adımları sade dilde anlatırız.",
  },
  {
    title: "Profesyonel yaklaşım",
    text: "Sakin, saygılı ve kullanıcı odaklı bir değerlendirme ortamı hedefleriz.",
  },
  {
    title: "Kolay iletişim",
    text: "Telefon ve WhatsApp üzerinden hızlıca ulaşabilirsiniz.",
  },
  {
    title: "Kullanıcı dostu randevu",
    text: "Birkaç mesaj veya kısa bir aramayla gün ve saat netleşir.",
  },
  {
    title: "Merkezi konum",
    text: "Tarsus’ta kolay ulaşılabilir bir noktada hizmet veriyoruz.",
  },
];

export function WhyUs() {
  return (
    <section className="py-20 md:py-28">
      <Container className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="eyebrow">Neden Baran Psikoteknik?</p>
          <h2 className="text-section mt-4 max-w-[14ch] text-balance">
            Güven veren, abartısız bir deneyim
          </h2>
          <p className="text-lede mt-4 max-w-md">
            Kanıtlanmamış üstünlük iddiaları yerine iletişim ve netlik üzerine
            odaklanıyoruz.
          </p>
          <div className="mt-8 max-w-sm">
            <Illustration name="safe-drive" className="h-auto w-full" />
          </div>
        </Reveal>

        <div className="space-y-0">
          {reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={i * 0.04}>
              <article className="border-t border-border py-6 first:border-t-0 first:pt-0 md:py-7">
                <div className="grid gap-3 md:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)] md:gap-8">
                  <h3 className="font-display text-xl font-bold tracking-tight md:text-2xl">
                    {reason.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-secondary md:text-base md:pt-1">
                    {reason.text}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
