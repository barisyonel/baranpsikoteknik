# Baran Psikoteknik — Kurumsal Web Sitesi

Tarsus / Mersin merkezli Baran Psikoteknik Değerlendirme Merkezi için premium, illüstrasyon odaklı Next.js kurumsal sitesi.

## Kurulum

```bash
npm install
cp .env.example .env.local
# NEXT_PUBLIC_SITE_URL değerini gerçek domain ile güncelleyin
npm run dev
```

- Geliştirme: [http://localhost:3000](http://localhost:3000)
- Production build: `npm run build && npm start`
- Lint: `npm run lint`

## Teknoloji

- Next.js 15 (App Router) + React 19 + TypeScript strict
- Tailwind CSS 4 + CSS design tokens
- Motion (Framer Motion) + Lucide React
- RSC varsayılan; animasyon / menü / accordion client component

## İçerik yönetimi

| Konu | Dosya |
|------|--------|
| İşletme (NAP, telefon, WhatsApp, adres) | `src/data/business.ts` |
| Navigasyon | `src/data/navigation.ts` |
| Hizmetler | `src/data/services.ts` |
| SSS | `src/data/faq.ts` |
| Blog | `src/data/blog.ts` |
| Site URL | `src/config/site.ts` + `NEXT_PUBLIC_SITE_URL` |

`needsVerification: true` alanları yayın öncesi işletme / hukuk onayı ister.

## Marka / logo

Mevcut işletme logosu projede bulunamadı. Geçici SVG marka: `public/brand/logo.svg`. Gerçek logoyu aynı path’e koyarak değiştirin (deforme etmeden).

## Deploy

Netlify veya Vercel. Backend / DB / auth yok. Randevu: `tel:` ve WhatsApp.

## Notlar

- Ruhsat, rapor süresi, mevzuat, psikolog özgeçmişi, hukuki metinler taslak / doğrulama bekliyor.
- Sahte yorum, puan, fiyat, çalışma saati eklenmedi.
- İllüstrasyonlar marka paletine uyumlu özgün SVG bileşenlerdir (`src/components/illustrations/`).
