import { MessageCircle } from "lucide-react";
import { business } from "@/data/business";

export function WhatsAppFloat() {
  return (
    <a
      href={business.whatsapp.url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 hidden size-14 items-center justify-center rounded-full bg-[#1FAF5A] text-white shadow-[var(--shadow-lift)] transition hover:scale-105 hover:bg-[#18964c] lg:inline-flex"
      aria-label="WhatsApp ile randevu al"
    >
      <MessageCircle className="size-6" aria-hidden />
    </a>
  );
}
