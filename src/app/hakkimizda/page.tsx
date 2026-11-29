import { CtaBand } from "@/components/sections/CtaBand";
import { Psychologist } from "@/components/sections/Psychologist";
import { WhyUs } from "@/components/sections/WhyUs";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/components/seo/schemas";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { VerificationNote } from "@/components/ui/VerificationNote";
import { business } from "@/data/business";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Hakkımızda",
  description:
    "Baran Psikoteknik Değerlendirme Merkezi hakkında bilgi. Tarsus / Mersin'de psikoteknik değerlendirme hizmetleri.",
  path: "/hakkimizda",
});

export default function HakkimizdaPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Anasayfa", path: "/" },
          { name: "Hakkımızda", path: "/hakkimizda" },
        ])}
      />
      <PageHero
        eyebrow="Kurumsal"
        title="Tarsus’ta sakin, net ve insan odaklı bir psikoteknik deneyimi"
        description={business.shortDescription}
      />
      <section className="py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4 text-base leading-relaxed text-secondary">
            <p>
              {business.name}, {business.regionLabel} bölgesinde psikoteknik
              değerlendirme hizmeti sunar. Amacımız süreci anlaşılır kılmak,
              belirsizliği azaltmak ve sürücülerin merkeze daha rahat gelmesini
              sağlamaktır.
            </p>
            <p>
              Randevu taleplerini telefon ve WhatsApp üzerinden karşılıyor;
              değerlendirme öncesinde temel sorularınıza net yanıt vermeye
              özen gösteriyoruz.
            </p>
          </div>
          <div className="rounded-[var(--radius-xl)] bg-sage/70 p-6">
            <h2 className="font-display text-2xl font-bold tracking-tight">
              Yayın öncesi doğrulama
            </h2>
            {business.license.needsVerification ? (
              <VerificationNote note={business.license.verificationNote} />
            ) : null}
            {business.reportTiming.needsVerification ? (
              <VerificationNote note={business.reportTiming.verificationNote} />
            ) : null}
          </div>
        </Container>
      </section>
      <Psychologist />
      <WhyUs />
      <CtaBand />
    </>
  );
}
