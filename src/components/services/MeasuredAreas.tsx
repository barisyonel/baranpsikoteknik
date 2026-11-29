import { Clock, Hand, ScanEye, UserRound } from "lucide-react";
import { Container } from "@/components/ui/Container";

/** İşletmenin afişindeki dört ölçüm alanı. */
const areas = [
  { title: "Dikkat", text: "Uzun süre odakta kalabilme ve önemli uyaranları fark etme.", Icon: ScanEye },
  { title: "Koordinasyon", text: "El, göz ve ayağın birlikte, uyumlu çalışabilmesi.", Icon: Hand },
  { title: "Tepki süresi", text: "Beklenmedik bir duruma ne kadar hızlı ve doğru yanıt verildiği.", Icon: Clock },
  { title: "Kişilik analizi", text: "Stres, risk alma ve trafikteki davranış eğilimleri.", Icon: UserRound },
];

export function MeasuredAreas() {
  return (
    <section className="surface-night relative py-16 md:py-20">
      <Container>
        <div className="max-w-2xl">
          <h2 className="text-section text-white">Değerlendirmede neye bakılır?</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/70">
            Tüm hizmetlerimizde bilgisayar destekli testlerle bu dört alan
            değerlendirilir; sonuçları psikolog yorumlar.
          </p>
        </div>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-xl)] bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {areas.map(({ title, text, Icon }) => (
            <li key={title} className="bg-night/60 p-6">
              <Icon className="size-7 text-signal" aria-hidden />
              <h3 className="mt-4 font-display text-xl font-extrabold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
      <div className="lane-x absolute inset-x-0 bottom-0" aria-hidden />
    </section>
  );
}
