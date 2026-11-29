import { MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { business } from "@/data/business";

/** Perspektif gece yolu: hero'nun tek "akılda kalan" öğesi. Şerit çizgileri yüklemede bir kez akar. */
function NightRoad({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 900 640" className={className} aria-hidden preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="hz" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3D74E0" stopOpacity=".55" />
          <stop offset="1" stopColor="#3D74E0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="asphalt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#13285A" />
          <stop offset="1" stopColor="#06112B" />
        </linearGradient>
        <linearGradient id="edge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".1" />
          <stop offset="1" stopColor="#fff" stopOpacity=".75" />
        </linearGradient>
      </defs>
      {/* ufuk ışığı */}
      <ellipse cx="600" cy="250" rx="420" ry="90" fill="url(#hz)" />
      {/* uzak tepeler */}
      <path d="M0 262c120-30 220-34 330-14s210 8 300-14 190-14 270 8v40H0z" fill="#0E2250" />
      {/* yol */}
      <path d="M582 250h36l282 390H120z" fill="url(#asphalt)" />
      <path d="M582 250 120 640" stroke="url(#edge)" strokeWidth="5" />
      <path d="M618 250l282 390" stroke="url(#edge)" strokeWidth="5" />
      {/* orta şerit */}
      <path
        d="M600 252 510 640"
        stroke="#F5B700"
        strokeWidth="9"
        strokeDasharray="44 40"
        className="road-flow"
        style={{ strokeLinecap: "butt" }}
      />
      {/* yol kenarı tabelası: gerçek iletişim bilgisi */}
      <g transform="translate(790 130)">
        <rect x="-3" y="72" width="6" height="140" fill="#9DB8E6" opacity=".5" />
        <rect x="-86" y="0" width="172" height="84" rx="10" fill="#1F4FB5" stroke="#fff" strokeWidth="3" />
        <text x="0" y="34" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="800" fontFamily="var(--font-archivo)">
          Tarsus
        </text>
        <text x="0" y="62" textAnchor="middle" fill="#DCE6F7" fontSize="15" fontWeight="600" fontFamily="var(--font-archivo)">
          Psikoteknik Merkezi
        </text>
      </g>
    </svg>
  );
}

export function Hero() {
  return (
    <section className="surface-night relative isolate overflow-hidden">
      <NightRoad className="absolute inset-0 -z-10 h-full w-full opacity-45 md:opacity-100" />
      <div className="absolute inset-y-0 left-0 -z-10 w-full bg-gradient-to-r from-night via-night/80 to-transparent md:w-3/5" />

      <Container wide className="flex flex-col justify-center py-16 md:min-h-[min(84svh,46rem)] md:py-24">
        <div className="max-w-[40rem]">
          <p className="rise-in inline-flex items-center gap-2 text-sm font-medium text-soft-mint">
            <MapPin className="size-4" aria-hidden />
            {business.regionLabel}
          </p>
          <h1
            className="text-display rise-in mt-5 text-balance text-white"
            style={{ animationDelay: "80ms" }}
          >
            Güvenli yollar, sağlıklı zihinlerle başlar.
          </h1>
          <p
            className="rise-in mt-6 max-w-[34rem] text-lg leading-relaxed text-white/75"
            style={{ animationDelay: "160ms" }}
          >
            Sürücüler için psikoteknik değerlendirme. Ne yapılacağını önceden
            anlatıyor, testleri sakin bir ortamda, acele etmeden tamamlatıyoruz.
          </p>
          <div className="rise-in mt-9 flex flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
            <Button href={business.whatsapp.url} size="lg" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="size-5" aria-hidden />
              WhatsApp&apos;tan randevu al
            </Button>
            <Button
              href={business.phone.telHref}
              size="lg"
              variant="ghost"
              className="text-white ring-1 ring-white/25 hover:bg-white/10"
            >
              <Phone className="size-5" aria-hidden />
              {business.phone.display}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
