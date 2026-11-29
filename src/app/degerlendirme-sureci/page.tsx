import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Process } from "@/components/sections/Process";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/components/seo/schemas";
import { Container } from "@/components/ui/Container";
import { VerificationNote } from "@/components/ui/VerificationNote";
import { business } from "@/data/business";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Psikoteknik Değerlendirme Süreci",
  description:
    "Tarsus'ta psikoteknik değerlendirme süreci: randevu, merkeze geliş, testler ve sonuç bilgilendirmesi. Baran Psikoteknik.",
  path: "/degerlendirme-sureci",
});

export default function SurecPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Anasayfa", path: "/" },
          { name: "Değerlendirme Süreci", path: "/degerlendirme-sureci" },
        ])}
      />
      <PageHero
        eyebrow="Süreç"
        title="Değerlendirme süreci adım adım"
        description="Kaygıyı azaltmak için süreci öngörülebilir parçalara ayırdık. Detaylar randevu sırasında netleştirilir."
      />
      <Process />
      <section className="pb-16">
        <Container className="max-w-3xl">
          {business.reportTiming.needsVerification ? (
            <VerificationNote note={business.reportTiming.verificationNote} />
          ) : null}
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
