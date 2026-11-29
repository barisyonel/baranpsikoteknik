import { services } from "@/data/services";
import type { NavItem } from "@/types";

export const mainNav: NavItem[] = [
  { label: "Anasayfa", href: "/" },
  {
    label: "Kurumsal",
    href: "/hakkimizda",
    children: [
      { label: "Hakkımızda", href: "/hakkimizda" },
      { label: "İletişim", href: "/iletisim" },
    ],
  },
  {
    label: "Psikoteknik",
    href: "/psikoteknik-nedir",
    children: [
      { label: "Psikoteknik Nedir?", href: "/psikoteknik-nedir" },
      { label: "Kimler İçin?", href: "/kimler-icin" },
      { label: "Değerlendirme Süreci", href: "/degerlendirme-sureci" },
      { label: "Sıkça Sorulan Sorular", href: "/sikca-sorulan-sorular" },
    ],
  },
  {
    label: "Hizmetler",
    href: "/hizmetler",
    children: [
      { label: "Tüm hizmetler", href: "/hizmetler" },
      ...services
        .filter((s) => s.category !== "destek")
        .map((s) => ({ label: s.shortTitle, href: `/hizmetler/${s.slug}` })),
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "İletişim", href: "/iletisim" },
];

export const footerNav = {
  quick: [
    { label: "Anasayfa", href: "/" },
    { label: "Hakkımızda", href: "/hakkimizda" },
    { label: "Hizmetler", href: "/hizmetler" },
    { label: "Blog", href: "/blog" },
    { label: "İletişim", href: "/iletisim" },
  ],
  psikoteknik: [
    { label: "Psikoteknik Nedir?", href: "/psikoteknik-nedir" },
    { label: "Kimler İçin?", href: "/kimler-icin" },
    { label: "Değerlendirme Süreci", href: "/degerlendirme-sureci" },
    { label: "Sıkça Sorulan Sorular", href: "/sikca-sorulan-sorular" },
  ],
  legal: [
    { label: "KVKK Aydınlatma Metni", href: "/kvkk" },
    { label: "Gizlilik Politikası", href: "/gizlilik-politikasi" },
    { label: "Çerez Politikası", href: "/cerez-politikasi" },
  ],
} as const;
