import type { ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    id: "randevu",
    number: "01",
    title: "Randevunuzu oluşturun",
    description:
      "Telefon veya WhatsApp üzerinden size uygun bir gün ve saat için randevu alın. Sorularınızı da bu aşamada sorabilirsiniz.",
    illustration: "appointment",
  },
  {
    id: "gelis",
    number: "02",
    title: "Merkezimize gelin",
    description:
      "Tarsus'taki merkezimize gelin. Sakin bir ortamda sizi karşılıyor ve süreç hakkında kısa bilgi veriyoruz.",
    illustration: "arrival",
  },
  {
    id: "degerlendirme",
    number: "03",
    title: "Değerlendirme sürecine katılın",
    description:
      "Bilgisayar destekli psikoteknik değerlendirme testlerine katılın. Adımlar size açıklanır; acele etmeden ilerlersiniz.",
    illustration: "assessment",
  },
  {
    id: "sonuc",
    number: "04",
    title: "Sonuç ve sonraki adımlar",
    description:
      "Değerlendirme sonrası sonuç ve sonraki işlemler hakkında bilgilendirilirsiniz. Rapor süreci işletme uygulamasına göre şekillenir.",
    illustration: "safe-drive",
  },
];
