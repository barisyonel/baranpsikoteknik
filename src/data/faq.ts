import type { FaqItem } from "@/types";

export const faqItems: FaqItem[] = [
  {
    id: "nedir",
    question: "Psikoteknik değerlendirme nedir?",
    answer:
      "Psikoteknik değerlendirme, sürücülerin dikkat, konsantrasyon, tepki hızı, görsel algı ve el-göz koordinasyonu gibi becerilerini bilgisayar destekli testlerle inceleyen bir süreçtir. Amacı, güvenli sürüş için önemli görülen bilişsel ve psikomotor beceriler hakkında bilgi sağlamaktır.",
  },
  {
    id: "kimler",
    question: "Psikoteknik belgesi kimler için gereklidir?",
    answer:
      "Genellikle ticari araç, kamyon, tır, taksi, toplu taşıma ve benzeri faaliyetlerde bulunan sürücüler için gündeme gelebilir. Zorunluluklar ehliyet sınıfı, faaliyet türü ve yürürlükteki mevzuata göre değişir. Kişisel durumunuz için ilgili mevzuatı veya yetkili mercileri kontrol etmeniz önerilir.",
    needsVerification: true,
    verificationNote: "Mevzuat kapsamı işletme / hukuk danışmanı ile doğrulanmalıdır.",
  },
  {
    id: "sure",
    question: "Değerlendirme ne kadar sürer?",
    answer:
      "Süre, uygulanan test setine ve merkeze göre değişebilir. Net süre bilgisi için randevu alırken merkezimizi aramanız en sağlıklısıdır.",
    needsVerification: true,
    verificationNote: "İşletmenin gerçek ortalama süre bilgisi doğrulanmalıdır.",
  },
  {
    id: "randevu",
    question: "Randevu nasıl alınır?",
    answer:
      "Randevu oluşturmak için telefon veya WhatsApp üzerinden bizimle iletişime geçebilirsiniz. Uygun gün ve saat için sizi yönlendireceğiz.",
  },
  {
    id: "belgeler",
    question: "Hangi belgelerle gelmeliyim?",
    answer:
      "Genellikle kimlik belgesi ve ehliyet gibi belgeler istenebilir. Güncel belge listesi için randevu alırken teyit etmenizi öneririz.",
    needsVerification: true,
    verificationNote: "İşletmenin güncel belge listesi doğrulanmalıdır.",
  },
  {
    id: "gecerlilik",
    question: "Psikoteknik belgesi ne kadar süre geçerlidir?",
    answer:
      "Geçerlilik süresi ilgili mevzuat ve belge türüne göre değişebilir. Kesin süre için yürürlükteki düzenlemeler esas alınmalıdır.",
    needsVerification: true,
    verificationNote: "Mevzuata bağlı geçerlilik süresi doğrulanmalıdır.",
  },
  {
    id: "surec",
    question: "Değerlendirme sırasında neler yapılır?",
    answer:
      "Genellikle bilgisayar destekli testler yoluyla dikkat, tepki hızı, görsel algı ve benzeri beceriler değerlendirilir. Süreç öncesinde size genel bilgilendirme yapılır. Bu site bir tanı veya gerçek test uygulaması değildir.",
  },
  {
    id: "sonuc",
    question: "Sonuçlarımı nasıl öğrenebilirim?",
    answer:
      "Sonuç ve sonraki adımlar hakkında merkezimizde bilgilendirilirsiniz. Rapor teslim şekli ve süresi işletme uygulamasına göre değişebilir.",
    needsVerification: true,
    verificationNote: "Rapor teslim süreci işletme tarafından netleştirilmelidir.",
  },
];
