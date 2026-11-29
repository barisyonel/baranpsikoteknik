export const siteConfig = {
  name: "Baran Psikoteknik Değerlendirme Merkezi",
  shortName: "Baran Psikoteknik",
  description:
    "Tarsus ve Mersin'de psikoteknik değerlendirme hizmetleri. Anlaşılır bilgilendirme, profesyonel yaklaşım ve kolay randevu.",
  locale: "tr_TR",
  language: "tr",
  get url() {
    return (
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
      "http://localhost:3000"
    );
  },
} as const;
