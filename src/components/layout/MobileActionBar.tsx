import { MapPinned, MessageCircle, Phone } from "lucide-react";
import { business } from "@/data/business";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white/95 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-12px_40px_-24px_rgb(20_45_59/0.35)] backdrop-blur-md lg:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-3 gap-2">
        <a
          href={business.phone.telHref}
          className="inline-flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-2xl bg-sage text-xs font-semibold text-primary-dark"
        >
          <Phone className="size-4 text-primary-green" aria-hidden />
          Hemen Ara
        </a>
        <a
          href={business.whatsapp.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-2xl bg-[#1FAF5A] text-xs font-semibold text-white"
        >
          <MessageCircle className="size-4" aria-hidden />
          WhatsApp
        </a>
        <a
          href={business.address.mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-2xl bg-primary-dark text-xs font-semibold text-white"
        >
          <MapPinned className="size-4 text-soft-mint" aria-hidden />
          Yol Tarifi
        </a>
      </div>
    </div>
  );
}
