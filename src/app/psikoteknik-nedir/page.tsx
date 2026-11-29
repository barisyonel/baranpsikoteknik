import { Illustration } from "@/components/illustrations/Illustration";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { SkillsOrbit } from "@/components/sections/SkillsOrbit";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/components/seo/schemas";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Psikoteknik Nedir?",
  description:
    "Psikoteknik değerlendirme nedir, hangi beceriler incelenir ve süreç nasıl işler? Tarsus Baran Psikoteknik bilgilendirme sayfası.",
  path: "/psikoteknik-nedir",
});

export default function PsikoteknikNedirPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Anasayfa", path: "/" },
          { name: "Psikoteknik Nedir?", path: "/psikoteknik-nedir" },
        ])}
      />
      <PageHero
        eyebrow="Psikoteknik"
        title="Psikoteknik değerlendirme nedir?"
        description="Sürücülerin dikkat, tepki hızı ve benzeri becerilerini bilgisayar destekli yöntemlerle inceleyen bir değerlendirme sürecidir. Bu sayfa genel bilgilendirme amaçlıdır."
      />
      <section className="py-16 md:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div className="rounded-[var(--radius-xl)] bg-sage/70 p-6">
            <Illustration name="assessment" className="h-auto w-full" />
          </div>
          <div className="space-y-4 text-base leading-relaxed text-secondary">
            <h2 className="font-display text-3xl font-bold tracking-tight text-primary-dark">
              Güvenli sürüş için bilişsel bir bakış
            </h2>
            <p>
              Psikoteknik değerlendirme; dikkat, konsantrasyon, tepki hızı,
              görsel algı, el-göz koordinasyonu ve karar verme gibi becerilere
              odaklanır. Amaç, sürücünün bu alanlardaki performansına dair
              standart bir değerlendirme ortamı sunmaktır.
            </p>
            <p>
              Süreç genellikle randevu, merkeze geliş, bilgisayar destekli
              testler ve sonuç bilgilendirmesi şeklinde ilerler. Zorunluluklar
              ve geçerlilik süreleri mevzuata göre değişebilir.
            </p>
          </div>
        </Container>
      </section>
      <SkillsOrbit />
      <CtaBand />
    </>
  );
}
