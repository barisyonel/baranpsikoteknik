import { CalendarCheck, Monitor, MapPin, UserRound } from "lucide-react";
import { Container } from "@/components/ui/Container";

const items = [
  { label: "Psikolog eşliğinde değerlendirme", Icon: UserRound },
  { label: "Bilgisayar destekli testler", Icon: Monitor },
  { label: "Telefon ve WhatsApp ile randevu", Icon: CalendarCheck },
  { label: "Tarsus merkezde, kolay ulaşım", Icon: MapPin },
];

export function TrustStrip() {
  return (
    <section className="relative bg-ink text-white" aria-label="Öne çıkan özellikler">
      <div className="lane-x absolute inset-x-0 top-0 opacity-90" />
      <Container wide>
        <ul className="grid grid-cols-1 gap-x-8 gap-y-4 py-7 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ label, Icon }) => (
            <li key={label} className="flex items-center gap-3 text-[0.95rem] font-medium text-white/85">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/8 text-soft-mint">
                <Icon className="size-[1.1rem]" aria-hidden />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
