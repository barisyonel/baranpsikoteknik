import Link from "next/link";
import { Illustration, type IllustrationName } from "@/components/illustrations/Illustration";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { audiences } from "@/data/audiences";
import { cn } from "@/lib/utils";

const washes = {
  mint: "bg-sky",
  peach: "bg-white ring-1 ring-border",
  lavender: "bg-sage",
  sage: "bg-white ring-1 ring-border",
  white: "bg-sky",
} as const;

function spanClass(id: string) {
  switch (id) {
    case "ticari":
      return "md:col-span-7";
    case "kamyon":
      return "md:col-span-5 md:row-span-2";
    case "taksi":
    case "toplu":
    case "servis":
      return "md:col-span-4";
    case "diger":
      return "md:col-span-8";
    default:
      return "md:col-span-6";
  }
}

export function Audiences() {
  return (
    <section className="bg-bg py-20 md:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Kimler için?</p>
          <h2 className="text-section mt-4 text-balance text-primary-dark">
            Psikoteknik kimler için gündeme gelir?
          </h2>
          <p className="text-lede mt-4">
            Ticari ve yolcu taşıyan sürücüler için sıkça konuşulur. Zorunluluklar
            ehliyet sınıfı, faaliyet türü ve mevzuata göre değişebilir.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 md:auto-rows-[minmax(14rem,auto)] md:grid-cols-12">
          {audiences.map((item, index) => (
            <Reveal
              key={item.id}
              delay={index * 0.04}
              className={cn(
                "group relative overflow-hidden rounded-[var(--radius-xl)] p-6 md:p-7",
                washes[item.accent],
                spanClass(item.id),
              )}
            >
              <div className="flex h-full min-h-[12rem] flex-col justify-between gap-6">
                <div className="max-w-sm">
                  <h3 className="font-display text-[1.7rem] font-extrabold text-primary-dark">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-primary-dark/70">
                    {item.description}
                  </p>
                </div>
                <Illustration
                  name={item.illustration as IllustrationName}
                  className="ml-auto h-32 w-44 transition duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 md:h-40 md:w-52"
                />
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 max-w-2xl text-sm text-secondary">
          Genel bilgilendirme amaçlıdır. Kişisel zorunluluklarınız için ilgili
          mevzuatı veya yetkili mercileri kontrol edin.{" "}
          <Link
            href="/kimler-icin"
            className="font-semibold text-primary-green underline decoration-primary-green/30 underline-offset-4"
          >
            Daha fazla bilgi
          </Link>
        </p>
      </Container>
    </section>
  );
}
