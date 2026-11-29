import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { VerificationNote } from "@/components/ui/VerificationNote";
import { business } from "@/data/business";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Gizlilik Politikası",
  description: "Baran Psikoteknik gizlilik politikası taslağı. Yayın öncesi onay gereklidir.",
  path: "/gizlilik-politikasi",
  noIndex: true,
});

export default function GizlilikPage() {
  return (
    <>
      <PageHero
        eyebrow="Yasal"
        title="Gizlilik Politikası"
        description="Taslak metin. Yayın öncesinde işletme onayı alınmalıdır."
      />
      <section className="py-16">
        <Container className="max-w-3xl space-y-4 text-sm leading-relaxed text-secondary">
          <VerificationNote />
          <p>
            {business.shortName}, ziyaretçi gizliliğine özen gösterir. Bu site
            üzerinden sağlık verisi veya üyelik bilgisi toplanmaz. İletişim
            kanallarıyla paylaşılan bilgiler yalnızca randevu ve bilgilendirme
            amacıyla kullanılır.
          </p>
          <p>
            Analitik araçlar eklendiğinde bu politika güncellenecek ve kullanıcılar
            bilgilendirilecektir.
          </p>
        </Container>
      </section>
    </>
  );
}
