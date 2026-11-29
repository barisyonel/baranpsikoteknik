import type { ServiceCategory, ServiceItem } from "@/types";

/**
 * Hizmet listesi, işletmenin Instagram paylaşımlarındaki "Hizmetlerimiz"
 * afişi ve bilgilendirme gönderilerine dayanır (@baran.psikoteknik).
 * Mevzuat, belge ve süre bilgileri işletme onayı olmadan kesinleştirilmez.
 */

const ortakOlcumler = ["Dikkat", "Koordinasyon", "Tepki süresi", "Kişilik analizi"];

const ortakBelgeler = [
  "T.C. kimlik kartı",
  "Varsa sürücü belgeniz (ehliyet)",
  "Kurum veya işvereninizin istediği ek evrak (varsa)",
];

const ortakAdimlar = [
  {
    title: "Randevu",
    text: "Telefon veya WhatsApp'tan size uygun gün ve saati belirleyin. Hangi amaçla rapor istediğinizi belirtmeniz yeterli.",
  },
  {
    title: "Kısa bilgilendirme",
    text: "Merkezde testlerin nasıl ilerleyeceği anlatılır, sorularınız yanıtlanır.",
  },
  {
    title: "Bilgisayar destekli testler",
    text: "Dikkat, koordinasyon ve tepki süresi gibi alanlar bilgisayar destekli testlerle değerlendirilir.",
  },
  {
    title: "Sonuç ve rapor",
    text: "Psikolog değerlendirmesinin ardından sonuç ve raporla ilgili bilgilendirilirsiniz.",
  },
];

export const serviceCategories: Record<ServiceCategory, { title: string; description: string }> = {
  surucu: {
    title: "Sürücü ve operatörler",
    description: "Mesleği veya ehliyet süreci nedeniyle psikoteknik raporuna ihtiyaç duyanlar.",
  },
  "ozel-durum": {
    title: "Özel durumlar",
    description: "Rapor yenileme ve ehliyetine el konulan sürücüler.",
  },
  destek: {
    title: "Bilgilendirme",
    description: "Hangi rapora ihtiyacınız olduğundan emin değilseniz buradan başlayın.",
  },
};

export const services: ServiceItem[] = [
  {
    slug: "psikoteknik-degerlendirme",
    title: "Psikoteknik Değerlendirme",
    shortTitle: "Psikoteknik değerlendirme",
    category: "destek",
    icon: "brain",
    shortDescription:
      "Dikkat, koordinasyon, tepki süresi ve kişilik özelliklerinin bilgisayar destekli testlerle değerlendirilmesi.",
    description:
      "Psikoteknik değerlendirme, güvenli sürüş ve iş güvenliği açısından önemli görülen dikkat, koordinasyon, tepki süresi ve kişilik özelliklerinin bilgisayar destekli testler ve psikolog değerlendirmesiyle incelenmesidir. Merkezimizde tüm hizmetler bu temel değerlendirme üzerine kuruludur; size hangi raporun gerektiğini randevu sırasında birlikte netleştiririz.",
    illustration: "assessment",
    accent: "mint",
    audience: [
      "Sürücü adayları ve profesyonel sürücüler",
      "Toplu taşıma, taksi, dolmuş ve servis sürücüleri",
      "İş makinesi kullananlar ve operatörler",
      "Raporunu yenilemesi gereken sürücüler",
    ],
    measures: ortakOlcumler,
    steps: ortakAdimlar,
    documents: ortakBelgeler,
    faqs: [
      {
        id: "neden",
        question: "Psikoteknik değerlendirme neyi ölçer?",
        answer:
          "Dikkat, koordinasyon, tepki süresi ve kişilik özellikleri gibi alanlara bakılır. Amaç bir sınavda başarı değil, güvenli sürüş için önemli becerilerin değerlendirilmesidir.",
      },
      {
        id: "hazirlik",
        question: "Teste hazırlanmam gerekir mi?",
        answer:
          "Özel bir hazırlık gerekmez. Dinlenmiş gelmeniz ve gözlük ya da lens kullanıyorsanız yanınızda bulundurmanız yeterlidir.",
      },
      {
        id: "sure",
        question: "Rapor ne zaman hazır olur?",
        answer:
          "Süre, raporun türüne ve günün yoğunluğuna göre değişebilir. Randevu alırken güncel süreyi sorabilirsiniz.",
      },
    ],
    source: "Instagram afişi: Hizmetlerimiz / ölçülen alanlar",
  },
  {
    slug: "surucu-adaylari",
    title: "Sürücü Adayları İçin Psikoteknik Değerlendirme",
    shortTitle: "Sürücü adayları",
    category: "surucu",
    icon: "graduation",
    shortDescription:
      "Ehliyet sürecinde psikoteknik raporu istenen sürücü adayları için değerlendirme.",
    description:
      "Bazı ehliyet sınıflarında ve mesleki belge süreçlerinde sürücü adaylarından psikoteknik değerlendirme raporu istenebilir. Hangi sınıf için rapora ihtiyaç duyduğunuzu randevu sırasında belirtmeniz yeterli; süreci baştan sona anlatır, testleri sakin bir ortamda tamamlamanızı sağlarız.",
    illustration: "appointment",
    accent: "sage",
    audience: [
      "Profesyonel ehliyet sınıfına başvuracak adaylar",
      "Sürücü kursu veya kurumu tarafından rapor istenenler",
      "İlk kez psikoteknik değerlendirmeye girecekler",
    ],
    measures: ortakOlcumler,
    steps: ortakAdimlar,
    documents: ortakBelgeler,
    faqs: [
      {
        id: "ilk-kez",
        question: "İlk kez giriyorum, testler zor mu?",
        answer:
          "Testlere başlamadan önce nasıl yapılacağı gösterilir. Ekrandaki yönergeleri takip etmeniz yeterlidir; acele etmeden ilerlersiniz.",
      },
      {
        id: "hangi-sinif",
        question: "Hangi ehliyet sınıfları için rapor gerekir?",
        answer:
          "Gereklilik ehliyet sınıfına ve yürürlükteki mevzuata göre değişir. Sürücü kursunuzdan veya bizi arayarak güncel bilgiyi alabilirsiniz.",
      },
    ],
    source: "Instagram afişi: Sürücü Adayları İçin Psikoteknik Değerlendirme",
    needsVerification: true,
    verificationNote: "Hangi ehliyet sınıflarında rapor istendiği güncel mevzuata göre işletme tarafından doğrulanmalıdır.",
  },
  {
    slug: "ticari-arac-suruculeri",
    title: "Profesyonel Sürücüler İçin Psikoteknik Değerlendirme",
    shortTitle: "Profesyonel sürücüler",
    category: "surucu",
    icon: "truck",
    shortDescription:
      "Kamyon, tır ve ticari araç kullanan sürücüler için psikoteknik raporu.",
    description:
      "Ticari faaliyet gösteren ve yük taşıyan sürücülerin geçerli bir psikoteknik belgesine sahip olması gerekebilir. Denetimlerde eksik belgeyle karşılaşmamak için raporunuzu son güne bırakmamanızı öneririz. Belgenin geçerlilik ve yenileme koşulları faaliyet türüne göre değişebilir.",
    illustration: "truck",
    accent: "peach",
    audience: [
      "Kamyon ve tır sürücüleri",
      "Ticari araç ve kamyonet kullananlar",
      "Lojistik ve nakliye firmalarında çalışan sürücüler",
      "SRC belgesi süreçlerinde rapor istenen sürücüler",
    ],
    measures: ortakOlcumler,
    steps: ortakAdimlar,
    documents: [...ortakBelgeler, "Varsa mevcut SRC belgeniz"],
    faqs: [
      {
        id: "denetim",
        question: "Belgem olmadan denetime girersem ne olur?",
        answer:
          "Psikoteknik belgesi zorunlu olan bir faaliyette belge olmadan yakalanmak idari para cezasına yol açabilir. Kesin yaptırımlar için güncel mevzuatı kontrol edin.",
      },
      {
        id: "firma",
        question: "Firmamızdaki birden fazla sürücü için randevu alabilir miyiz?",
        answer:
          "Evet. Sürücü sayısını ve uygun günleri WhatsApp'tan iletirseniz randevuları birlikte planlayabiliriz.",
      },
    ],
    source: "Instagram afişi: Profesyonel Sürücüler İçin; 'Paranızı cezalara ödemeyin' gönderisi",
    needsVerification: true,
    verificationNote: "SRC ile ilişki, geçerlilik süresi ve yaptırımlar güncel mevzuata göre doğrulanmalıdır.",
  },
  {
    slug: "taksi-ve-toplu-tasima",
    title: "Toplu Taşıma Sürücüleri İçin Psikoteknik Değerlendirme",
    shortTitle: "Toplu taşıma, taksi ve dolmuş",
    category: "surucu",
    icon: "bus",
    shortDescription:
      "Otobüs, dolmuş, minibüs ve taksi gibi yolcu taşıyan sürücüler için değerlendirme.",
    description:
      "Yolcu taşıyan sürücüler her gün çok sayıda insanın güvenliğinden sorumludur. Bu nedenle otobüs, minibüs, dolmuş ve taksi sürücülerinden psikoteknik raporu istenebilir. Değerlendirmede dikkat, tepki süresi ve stres altında karar verme gibi alanlar öne çıkar.",
    illustration: "transit",
    accent: "lavender",
    audience: [
      "Şehir içi ve şehirler arası otobüs sürücüleri",
      "Dolmuş ve minibüs sürücüleri",
      "Taksi sürücüleri",
      "Belediye ve özel toplu taşıma işletmelerinde çalışanlar",
    ],
    measures: ortakOlcumler,
    steps: ortakAdimlar,
    documents: ortakBelgeler,
    faqs: [
      {
        id: "kurum",
        question: "Çalıştığım kurum raporu istiyor, hangi raporu almalıyım?",
        answer:
          "Kurumunuzun yazısı veya talebiyle gelirseniz hangi değerlendirmenin gerektiğini birlikte netleştiririz.",
      },
    ],
    source: "Instagram afişi: Toplu Taşıma Sürücüleri İçin; 'Güvenli sürüş önce zihinde başlar' gönderisi",
    needsVerification: true,
  },
  {
    slug: "okul-servisi-suruculeri",
    title: "Okul Servisi Sürücüleri İçin Psikoteknik Değerlendirme",
    shortTitle: "Okul servisi sürücüleri",
    category: "surucu",
    icon: "school",
    shortDescription:
      "Öğrenci taşıyan servis sürücüleri için okul dönemi öncesi psikoteknik raporu.",
    description:
      "Öğrenci servisi sürücüleri, en hassas yolcuları taşır. Okul dönemi başlamadan önce psikoteknik belgenizin geçerli olduğundan emin olun. Psikoteknik belgesi olmadan ticari faaliyette bulunmak idari para cezasıyla sonuçlanabilir.",
    illustration: "service-van",
    accent: "sage",
    audience: [
      "Öğrenci servisi sürücüleri",
      "Personel servisi sürücüleri",
      "Servis firmaları ve kooperatifler",
    ],
    measures: ortakOlcumler,
    steps: ortakAdimlar,
    documents: ortakBelgeler,
    faqs: [
      {
        id: "ne-zaman",
        question: "Raporu ne zaman almalıyım?",
        answer:
          "Okul dönemi başlamadan önce yoğunluk artar. Yaz aylarında veya dönem başlamadan birkaç hafta önce randevu almanızı öneririz.",
      },
    ],
    source: "Instagram gönderisi: 'Okullar başlıyor! Öğrenci servisi taşıyorsan dikkat'",
    needsVerification: true,
  },
  {
    slug: "is-makinesi-operatorleri",
    title: "İş Makinesi ve Operatörler İçin Psikoteknik Değerlendirme",
    shortTitle: "İş makinesi ve operatörler",
    category: "surucu",
    icon: "forklift",
    shortDescription:
      "Forklift, ekskavatör, vinç gibi iş makinesi kullanan operatörler için değerlendirme.",
    description:
      "İş makinesi kullanmak; dikkat, el-göz koordinasyonu ve hızlı tepki gerektirir. Operatörlerin işe girişte veya işveren talebiyle psikoteknik değerlendirmeden geçmesi istenebilir. Değerlendirme, iş güvenliği açısından önemli becerilere odaklanır.",
    illustration: "commercial",
    accent: "peach",
    audience: [
      "Forklift ve istif makinesi operatörleri",
      "Ekskavatör, loder, greyder gibi iş makinesi kullananlar",
      "Vinç operatörleri",
      "İş güvenliği kapsamında rapor istenen çalışanlar",
    ],
    measures: ortakOlcumler,
    steps: ortakAdimlar,
    documents: [...ortakBelgeler, "Varsa operatör belgeniz"],
    faqs: [
      {
        id: "isveren",
        question: "İşverenim rapor istedi, kurumsal randevu alabilir miyiz?",
        answer:
          "Evet. Çalışan sayısını ve uygun tarihleri iletirseniz toplu randevu planlayabiliriz.",
      },
    ],
    source: "Instagram afişi: İş Makinesi ve Operatörler İçin Psikoteknik Değerlendirme",
    needsVerification: true,
  },
  {
    slug: "periyodik-psikoteknik",
    title: "Periyodik Psikoteknik Değerlendirme",
    shortTitle: "Periyodik değerlendirme",
    category: "ozel-durum",
    icon: "repeat",
    shortDescription:
      "Süresi dolan psikoteknik raporunu yenilemesi gereken sürücüler için.",
    description:
      "Psikoteknik belgesinin belirli aralıklarla yenilenmesi gerekebilir. Belgenizin geçerlilik tarihini takip etmek, denetimlerde sorun yaşamamanın en kolay yoludur. Süresi yaklaşan veya dolmuş belgeniz için randevu alarak değerlendirmenizi yenileyebilirsiniz.",
    illustration: "safe-drive",
    accent: "mint",
    audience: [
      "Belgesinin süresi dolan veya dolmak üzere olan sürücüler",
      "İşvereni tarafından periyodik kontrol istenen çalışanlar",
    ],
    measures: ortakOlcumler,
    steps: ortakAdimlar,
    documents: [...ortakBelgeler, "Varsa önceki psikoteknik raporunuz"],
    faqs: [
      {
        id: "gecerlilik",
        question: "Psikoteknik belgesi kaç yıl geçerli?",
        answer:
          "Geçerlilik süresi faaliyet türüne ve mevzuata göre değişebilir. Belgenizin üzerindeki tarihi kontrol edin veya bizi arayın.",
      },
      {
        id: "erken",
        question: "Süresi dolmadan yenileyebilir miyim?",
        answer:
          "Son güne bırakmamanızı öneririz. Uygun zamanlamayı randevu sırasında birlikte değerlendirebiliriz.",
      },
    ],
    source: "Instagram afişi: Periyodik Psikoteknik Değerlendirme",
    needsVerification: true,
    verificationNote: "Belgenin geçerlilik süresi ve yenileme aralığı güncel mevzuata göre doğrulanmalıdır.",
  },
  {
    slug: "ehliyetine-el-konulan-suruculer",
    title: "Ehliyetine El Konulan Sürücüler İçin Psikoteknik Raporu",
    shortTitle: "Ehliyetine el konulan sürücüler",
    category: "ozel-durum",
    icon: "license",
    shortDescription:
      "Trafikte araçtan inip kavga gibi nedenlerle ehliyetine el konulan sürücüler için rapor.",
    description:
      "Trafikte araçtan inerek kavgaya karışan sürücülerin ehliyetine el konulabilir ve sürücü belgesinin iadesi için psikoteknik raporu istenebilir. Benzer şekilde bazı trafik ihlallerinden sonra da değerlendirme gündeme gelebilir. Süreci sakin ve yargılamadan yürütür, hangi belgelere ihtiyacınız olduğunu önceden anlatırız.",
    illustration: "judgment",
    accent: "lavender",
    audience: [
      "Araçtan inip kavga nedeniyle ehliyetine el konulan sürücüler",
      "Ehliyet iadesi için psikoteknik raporu istenen sürücüler",
    ],
    measures: ortakOlcumler,
    steps: ortakAdimlar,
    documents: [...ortakBelgeler, "El koyma ile ilgili tutanak veya resmi yazı (varsa)"],
    faqs: [
      {
        id: "zorunlu",
        question: "Ehliyetime el konuldu, psikoteknik raporu zorunlu mu?",
        answer:
          "Araçtan inip kavga nedeniyle ehliyete el konulması durumunda psikoteknik raporu istenmektedir. Size verilen tutanak veya yazıyla gelirseniz süreci birlikte netleştiririz.",
      },
      {
        id: "gizlilik",
        question: "Bilgilerim başkalarıyla paylaşılır mı?",
        answer:
          "Değerlendirme bilgileri gizli tutulur ve yalnızca mevzuatın öngördüğü şekilde kullanılır.",
      },
    ],
    source: "Instagram gönderisi: 'Araçtan kavga sebebiyle inince ehliyete el konulur ise psikoteknik raporu almak zorunludur'",
    needsVerification: true,
    verificationNote: "El koyma sonrası rapor şartı ve iade süreci güncel mevzuata göre doğrulanmalıdır.",
  },
  {
    slug: "bilgilendirme-ve-randevu",
    title: "Bilgilendirme ve Randevu Desteği",
    shortTitle: "Bilgilendirme ve randevu",
    category: "destek",
    icon: "chat",
    shortDescription:
      "Hangi rapora ihtiyacınız olduğunu, ne getirmeniz gerektiğini telefon veya WhatsApp'tan sorun.",
    description:
      "Hangi psikoteknik raporuna ihtiyacınız olduğundan emin değilseniz, hangi belgelerle gelmeniz gerektiğini veya uygun randevu saatlerini öğrenmek istiyorsanız bize telefon veya WhatsApp üzerinden ulaşabilirsiniz. Bilgilendirme ücretsizdir; tıbbi veya hukuki kesin sonuç garantisi verilmez.",
    illustration: "phone",
    accent: "sage",
    audience: [
      "Hangi rapora ihtiyacı olduğundan emin olmayanlar",
      "Firma veya kurum adına toplu randevu planlayanlar",
    ],
    measures: [],
    steps: [
      { title: "Bize yazın veya arayın", text: "Raporu hangi amaçla istediğinizi kısaca anlatın." },
      { title: "Birlikte netleştirelim", text: "Gereken değerlendirmeyi ve getirmeniz gerekenleri söyleyelim." },
      { title: "Randevunuz hazır", text: "Size uygun gün ve saati birlikte belirleyelim." },
    ],
    documents: [],
    faqs: [],
    needsVerification: false,
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function servicesByCategory(category: ServiceCategory) {
  return services.filter((s) => s.category === category);
}

export function serviceWhatsappUrl(href: string, service: Pick<ServiceItem, "shortTitle">) {
  const text = `Merhaba, ${service.shortTitle.toLocaleLowerCase("tr-TR")} için psikoteknik değerlendirme hakkında bilgi almak ve randevu oluşturmak istiyorum.`;
  return `${href}?text=${encodeURIComponent(text)}`;
}
