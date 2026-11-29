import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/components/seo/schemas";
import { MeasuredAreas } from "@/components/services/MeasuredAreas";
import { ServiceDirectory } from "@/components/services/ServiceDirectory";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Hizmetlerimiz",
  description:
    "Tarsus'ta sürücü adayları, profesyonel sürücüler, toplu taşıma ve okul servisi sürücüleri, iş makinesi operatörleri için psikoteknik değerlendirme; periyodik rapor ve ehliyetine el konulan sürücüler için rapor.",
  path: "/hizmetler",
});

export default function HizmetlerPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Anasayfa", path: "/" },
          { name: "Hizmetler", path: "/hizmetler" },
        ])}
      />
      <PageHero
        eyebrow="Hizmetler"
        title="Hangi psikoteknik raporuna ihtiyacınız var?"
        description="Mesleğinize veya durumunuza uygun hizmeti seçin; kimler için olduğunu, nasıl ilerlediğini ve yanınızda ne getirmeniz gerektiğini görün."
      />
      <section className="py-16 md:py-24">
        <Container>
          <ServiceDirectory />
        </Container>
      </section>
      <MeasuredAreas />
      <CtaBand />
    </>
  );
}
