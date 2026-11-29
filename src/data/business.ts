import { siteConfig } from "@/config/site";

export const business = {
  name: siteConfig.name,
  shortName: siteConfig.shortName,
  psychologist: {
    name: "Baran KOŞKAN",
    title: "Psikolog",
    /**
     * Eğitim, deneyim ve uzmanlık alanları işletme tarafından
     * sağlanana kadar burada tutulmaz / uydurulmaz.
     */
    bio: "Baran Psikoteknik Değerlendirme Merkezi'nde psikoteknik değerlendirme süreçlerini yürütür. Detaylı özgeçmiş ve mesleki bilgiler yayın öncesinde işletme tarafından tamamlanacaktır.",
    photoAvailable: false,
    needsVerification: true,
    verificationNote:
      "Psikolog unvanı, eğitim ve deneyim bilgileri işletme tarafından doğrulanmalıdır.",
  },
  phone: {
    display: "0541 964 38 67",
    e164: "+905419643867",
    telHref: "tel:+905419643867",
  },
  whatsapp: {
    href: "https://wa.me/905419643867",
    message:
      "Merhaba, psikoteknik değerlendirme hakkında bilgi almak ve randevu oluşturmak istiyorum.",
    get url() {
      return `${this.href}?text=${encodeURIComponent(this.message)}`;
    },
  },
  social: {
    instagram: {
      label: "Instagram",
      href: "https://www.instagram.com/baran.psikoteknik/",
      handle: "@baran.psikoteknik",
    },
  },
  address: {
    street: "Yeni Ömerli Mahallesi, Kardeş Langen Bulvarı, Galip Ekenler A Blok, No: 4/1",
    district: "Tarsus",
    city: "Mersin",
    country: "Türkiye",
    full: "Yeni Ömerli Mahallesi, Kardeş Langen Bulvarı, Galip Ekenler A Blok, No: 4/1, Tarsus / Mersin",
    mapsQuery:
      "Yeni Ömerli Mahallesi, Kardeş Langen Bulvarı, Galip Ekenler A Blok, No: 4/1, Tarsus, Mersin",
    get mapsHref() {
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(this.mapsQuery)}`;
    },
  },
  serviceArea: ["Tarsus", "Mersin"],
  regionLabel: "Tarsus / Mersin",
  license: {
    claim:
      "T.C. Sağlık Bakanlığı onaylı ve ruhsatlı psikoteknik değerlendirme merkezi",
    needsVerification: true,
    verificationNote:
      "Ruhsat ve onay bilgisi Instagram profilinde belirtilmiştir; yayın öncesinde resmi belgelerle doğrulanmalıdır. Sitede kesin iddia olarak sunulmamalıdır.",
  },
  reportTiming: {
    claim: "Kısa sürede psikoteknik raporu hizmeti",
    needsVerification: true,
    verificationNote:
      "Rapor teslim süresi işletme uygulamasına göre değişebilir. Kesin süre garantisi verilmemelidir.",
  },
  tagline: "Güvenli yollar, sağlıklı zihinlerle başlar.",
  shortDescription:
    "Tarsus merkezli Baran Psikoteknik, psikoteknik değerlendirme sürecini anlaşılır, sakin ve profesyonel bir yaklaşımla sunar.",
} as const;

export type Business = typeof business;
