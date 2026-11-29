import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { VerificationNote } from "@/components/ui/VerificationNote";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Çerez Politikası",
  description: "Baran Psikoteknik çerez politikası taslağı. Yayın öncesi onay gereklidir.",
  path: "/cerez-politikasi",
  noIndex: true,
});

export default function CerezPage() {
  return (
    <>
      <PageHero
        eyebrow="Yasal"
        title="Çerez Politikası"
        description="Taslak metin. Üçüncü taraf çerezler eklendiğinde güncellenmelidir."
      />
      <section className="py-16">
        <Container className="max-w-3xl space-y-4 text-sm leading-relaxed text-secondary">
          <VerificationNote note="Çerez ve analitik entegrasyonları sonrası metin güncellenmelidir." />
          <p>
            Bu sitenin ilk sürümünde zorunlu teknik çerezler dışında pazarlama
            çerezi kullanılmamaktadır. Gelecekte analitik araçlar eklenirse çerez
            tercihleri ve bu politika güncellenecektir.
          </p>
        </Container>
      </section>
    </>
  );
}
