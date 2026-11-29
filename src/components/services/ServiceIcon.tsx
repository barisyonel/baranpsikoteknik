import {
  Brain,
  Bus,
  Forklift,
  GraduationCap,
  IdCard,
  MessagesSquare,
  RefreshCw,
  School,
  Truck,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIcon as ServiceIconName } from "@/types";

const icons: Record<ServiceIconName, LucideIcon> = {
  brain: Brain,
  graduation: GraduationCap,
  truck: Truck,
  bus: Bus,
  school: School,
  forklift: Forklift,
  repeat: RefreshCw,
  license: IdCard,
  chat: MessagesSquare,
};

export function ServiceIcon({ name, className }: { name: ServiceIconName; className?: string }) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden />;
}
