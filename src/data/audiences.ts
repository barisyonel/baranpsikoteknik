import type { AudienceItem } from "@/types";

export const audiences: AudienceItem[] = [
  {
    id: "ticari",
    title: "Ticari araç sürücüleri",
    description:
      "Ticari taşımacılık yapan sürücüler için psikoteknik değerlendirme sıkça gündeme gelir. Gereklilik faaliyet türüne göre değişebilir.",
    illustration: "commercial",
    accent: "mint",
    span: "wide",
  },
  {
    id: "kamyon",
    title: "Kamyon ve tır sürücüleri",
    description:
      "Ağır vasıta sürücüleri için dikkat, tepki ve karar verme becerileri kritik önem taşır.",
    illustration: "truck",
    accent: "peach",
    span: "tall",
  },
  {
    id: "taksi",
    title: "Taksi sürücüleri",
    description:
      "Yolcu taşıyan taksi sürücüleri için psikoteknik süreç hakkında bilgilendirme ve randevu desteği.",
    illustration: "taxi",
    accent: "lavender",
  },
  {
    id: "toplu",
    title: "Toplu taşıma sürücüleri",
    description:
      "Minibüs ve benzeri toplu taşıma araçlarında görev alan sürücüler.",
    illustration: "transit",
    accent: "sage",
  },
  {
    id: "servis",
    title: "Servis aracı sürücüleri",
    description:
      "Personel veya öğrenci servisi gibi hizmetlerde görev alan sürücüler.",
    illustration: "service-van",
    accent: "white",
  },
  {
    id: "diger",
    title: "Diğer sürücüler",
    description:
      "Mevzuat kapsamında değerlendirme yaptırması gereken diğer sürücü grupları. Kişisel durumunuza göre gereklilikler değişebilir.",
    illustration: "question",
    accent: "mint",
    span: "wide",
  },
];
