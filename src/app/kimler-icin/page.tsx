import { PageHero } from "@/components/layout/PageHero";
import { Audiences } from "@/components/sections/Audiences";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/components/seo/schemas";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Psikoteknik Kimler İçin Gereklidir?",
  description:
    "Ticari araç, kamyon, taksi ve toplu taşıma sürücüleri için psikoteknik bilgilendirmesi. Gereklilikler mevzuata göre değişebilir.",
  path: "/kimler-icin",
});

export default function KimlerIcinPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Anasayfa", path: "/" },
          { name: "Kimler İçin?", path: "/kimler-icin" },
        ])}
      />
      <PageHero
        eyebrow="Hedef gruplar"
        title="Psikoteknik kimler için gündeme gelir?"
        description="Bu sayfa genel bilgilendirme sunar. Kişisel zorunluluklarınız ehliyet sınıfı, faaliyet türü ve yürürlükteki mevzuata göre değişebilir."
      />
      <section className="py-12">
        <Container>
          <p className="max-w-3xl text-base leading-relaxed text-secondary">
            Aşağıdaki gruplar psikoteknik değerlendirme ile sıkça ilişkilendirilir.
            Kesin gereklilik için resmi kaynaklara başvurmanızı öneririz.
          </p>
        </Container>
      </section>
      <Audiences />
      <CtaBand />
    </>
  );
}
