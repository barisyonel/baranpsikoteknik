import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { VerificationNote } from "@/components/ui/VerificationNote";
import { business } from "@/data/business";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "KVKK Aydınlatma Metni",
  description: "Baran Psikoteknik KVKK aydınlatma metni taslağı. Yayın öncesi hukuk danışmanı onayı gereklidir.",
  path: "/kvkk",
  noIndex: true,
});

export default function KvkkPage() {
  return (
    <>
      <PageHero
        eyebrow="Yasal"
        title="KVKK Aydınlatma Metni"
        description="Bu metin taslak niteliktedir; kesin hukuki metin işletme ve hukuk danışmanı tarafından onaylanmalıdır."
      />
      <section className="py-16">
        <Container className="prose-legal max-w-3xl space-y-4 text-sm leading-relaxed text-secondary">
          <VerificationNote note="KVKK metni yayın öncesinde hukuki onaydan geçirilmelidir." />
          <p>
            {business.name} (“Veri Sorumlusu”), web sitesi ziyaretçileri ve iletişim
            kanalları üzerinden ulaşan kişilerle ilgili olarak 6698 sayılı Kişisel
            Verilerin Korunması Kanunu kapsamında aydınlatma yükümlülüğünü yerine
            getirmek üzere bu taslağı hazırlamıştır.
          </p>
          <h2 className="font-display text-xl font-bold text-primary-dark">İşlenen veriler</h2>
          <p>
            Web sitesi üzerinden şu an için üyelik veya sağlık verisi toplanmaz.
            Telefon veya WhatsApp ile iletişime geçildiğinde ad, telefon numarası
            ve randevu talebine ilişkin bilgiler işlenebilir.
          </p>
          <h2 className="font-display text-xl font-bold text-primary-dark">Amaç</h2>
          <p>
            İletişim taleplerinin yanıtlanması, randevu süreçlerinin yürütülmesi ve
            yasal yükümlülüklerin yerine getirilmesi.
          </p>
          <h2 className="font-display text-xl font-bold text-primary-dark">İletişim</h2>
          <p>
            Talepleriniz için {business.phone.display} numarası veya{" "}
            {business.address.full} adresi üzerinden bize ulaşabilirsiniz.
          </p>
        </Container>
      </section>
    </>
  );
}
