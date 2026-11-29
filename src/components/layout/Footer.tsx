import Link from "next/link";
import { Instagram, MapPin, Navigation, Phone } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/ui/Container";
import { business } from "@/data/business";
import { footerNav } from "@/data/navigation";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-night text-white relative">
      <div className="lane-x absolute inset-x-0 top-0" aria-hidden />
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
            {business.shortDescription}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={business.social.instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm transition hover:bg-white/15"
            >
              <Instagram className="size-4" aria-hidden />
              Instagram
            </a>
            <a
              href={business.address.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm transition hover:bg-white/15"
            >
              <Navigation className="size-4" aria-hidden />
              Yol Tarifi
            </a>
          </div>
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-sm font-semibold text-white/50">Hızlı Bağlantılar</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {footerNav.quick.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-sm font-semibold text-white/50">Psikoteknik</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {footerNav.psikoteknik.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-sm font-semibold text-white/50">İletişim</h2>
          <ul className="mt-4 space-y-4 text-sm text-white/80">
            <li>
              <a href={business.phone.telHref} className="inline-flex items-start gap-2 hover:text-white">
                <Phone className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden />
                {business.phone.display}
              </a>
            </li>
            <li className="inline-flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden />
              <span>{business.address.full}</span>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-4 py-6 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {business.shortName}. Tüm hakları saklıdır.
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {footerNav.legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
