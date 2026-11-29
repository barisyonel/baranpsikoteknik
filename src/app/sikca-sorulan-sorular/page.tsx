import { Illustration } from "@/components/illustrations/Illustration";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqPageSchema } from "@/components/seo/schemas";
import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { VerificationNote } from "@/components/ui/VerificationNote";
import { faqItems } from "@/data/faq";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Sıkça Sorulan Sorular",
  description:
    "Psikoteknik değerlendirme hakkında sık sorulan sorular: süre, belgeler, randevu ve geçerlilik. Tarsus Baran Psikoteknik.",
  path: "/sikca-sorulan-sorular",
});

export default function FaqPage() {
  const items = faqItems.map((item) => ({
    id: item.id,
    question: item.question,
    answer: item.answer,
    footer: item.needsVerification ? (
      <VerificationNote note={item.verificationNote} />
    ) : undefined,
  }));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Anasayfa", path: "/" },
            { name: "Sıkça Sorulan Sorular", path: "/sikca-sorulan-sorular" },
          ]),
          faqPageSchema(faqItems),
        ]}
      />
      <PageHero
        eyebrow="SSS"
        title="Sıkça sorulan sorular"
        description="Mevzuat zaman zaman değişebilir. Size özel durum ve güncel uygulama için bizi arayabilirsiniz."
      />
      <section className="py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Accordion items={items} />
          <div className="rounded-[var(--radius-xl)] bg-lavender/40 p-6 h-fit">
            <Illustration name="question" className="h-auto w-full" />
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
