# AGENTS.md — Baran Psikoteknik

## Proje

Baran Psikoteknik Değerlendirme Merkezi kurumsal web sitesi. Frontend-only Next.js App Router projesi.

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

## Ortam

- `NEXT_PUBLIC_SITE_URL` — canonical / OG / sitemap tabanı (`.env.example`)

## Dokunma / dokunma

- İşletme bilgileri: `src/data/business.ts` — tek kaynak
- Navigasyon: `src/data/navigation.ts`
- İçerik (FAQ, blog, hizmetler): `src/data/*`
- Tasarım tokenları: `src/app/globals.css`
- Doğrulanmamış içerik: `needsVerification: true` alanları

## Deploy

Netlify veya Vercel. Backend / DB / auth yok. Randevu telefon + WhatsApp.

## Güvenlik / içerik

Sahte yorum, rating, istatistik, sertifika, fiyat, çalışma saati uydurma. Mevzuat ve ruhsat metinlerini işletme onayı olmadan kesinleştirme.
