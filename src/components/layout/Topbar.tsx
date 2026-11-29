import { Instagram, MapPin, Phone } from "lucide-react";
import { business } from "@/data/business";
import { Container } from "@/components/ui/Container";

export function Topbar() {
  return (
    <div className="hidden border-b border-white/10 bg-night text-white/85 md:block">
      <Container className="flex h-9 items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-5">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5 opacity-70" aria-hidden />
            {business.regionLabel}
          </span>
          <a
            href={business.phone.telHref}
            className="inline-flex items-center gap-1.5 transition hover:text-signal"
          >
            <Phone className="size-3.5 opacity-70" aria-hidden />
            {business.phone.display}
          </a>
        </div>
        <div className="flex items-center gap-4">
          {business.license.needsVerification ? (
            process.env.NODE_ENV === "production" ? null : (
              <span className="text-white/55">Ruhsat bilgisi doğrulanacak</span>
            )
          ) : (
            <span>{business.license.claim}</span>
          )}
          <a
            href={business.social.instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-signal"
          >
            <Instagram className="size-3.5" aria-hidden />
            {business.social.instagram.handle}
          </a>
        </div>
      </Container>
    </div>
  );
}
