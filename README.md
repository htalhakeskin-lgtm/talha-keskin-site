# Talha Keskin · Kişisel Portfolyo

Hasan Talha Keskin'in iki dilli (TR / EN) dijital CV'si: kariyer hikâyesi, projeler ve site içinde canlı önizleme. **Canlı:** https://talha-keskin.vercel.app

## English summary

A bilingual (Turkish / English) digital CV for a full stack developer. Visitors follow the career story, filter projects by sector and technology, try each project inside a live preview window without leaving the site, and download the CV in their language. Built with Next.js, TypeScript and Tailwind CSS as a fully static site; content lives in typed, validated data files.

## Özellikler

- Kariyer hikâyesi akışı ve çalışma biçimi
- Proje listesi, durum / sektör / teknoloji filtresi, yetkinlik haritası
- Canlı önizleme penceresi (masaüstü / telefon görünümü), izin yoksa ekran görüntüsü galerisi
- Türkçe ve İngilizce, seçilen dil hatırlanır
- Dile göre CV PDF indirme
- Telefon numarası yok; iletişim e-posta, GitHub ve LinkedIn üzerinden

Durum: Faz 3 (kurulum) tamamlandı; özellikler [docs/ilerleme.md](docs/ilerleme.md)'deki dilim sırasıyla geliştiriliyor.

## Teknolojiler

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Zod · Vitest · Playwright · Lighthouse CI · Vercel

## Yerel kurulum

Gereksinimler: Node.js 24 (`.nvmrc`), pnpm 12.

```bash
pnpm install
cp .env.example .env.local      # NEXT_PUBLIC_SITE_URL=http://localhost:3000
pnpm dev                        # http://localhost:3000
```

Stil karosu: `http://localhost:3000/stil` (üretimde kapalı).

## Komutlar

| Komut | Ne yapar |
|---|---|
| `pnpm dev` | Geliştirme sunucusu |
| `pnpm check` | Lint, tip, biçim ve birim testleri |
| `pnpm build` | Üretim derlemesi |
| `pnpm test:e2e` | Uçtan uca testler (3000 doluysa `E2E_BASE_URL=http://localhost:3100`) |
| `pnpm lighthouse` | Lighthouse CI (3000 doluysa `LHCI_PORT=3100`) |
| `pnpm screenshots` | Portfolyo ekran görüntüleri |
| `pnpm embed:check` | Canlı projelerin önizlemeye izin verip vermediğini denetler |
| `pnpm screenshots:projects` | Canlı projelerin ekranlarını `public/projects/` altına çeker (var olanın üstüne yazmaz) |
| `pnpm cv:pdf` · `pnpm cv:check` | CV PDF'lerini üretir · içerikten eski mi denetler |
| `pnpm gorsel:manifest` | Proje görsellerinin adını denetler, üst veriyi temizler, boyut manifestini yazar |

## Ortam değişkenleri

| Değişken | Açıklama |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Tek kanonik adres. Alan adına taşınırken yalnızca bu değişir. |
| `PORTFOLIO_ORIGINS` | Sitenin yayınlandığı bütün adresler (boşlukla). Önizleme izin denetimi kullanır. |
| `VERCEL_ENV` | Vercel otomatik verir; yalnızca `production` indekslenir. |

## İçerik güncelleme

- **Proje görselleri:** [docs/proje-gorselleri.md](docs/proje-gorselleri.md)
- **Önizleme izinleri (diğer projelerin başlıkları):** [docs/onizleme-izinleri.md](docs/onizleme-izinleri.md)
### Proje ekleme

1. `content/projects.ts` dizisine bir kayıt ekle. Çevrilecek her alan `{ tr: "…", en: "…" }`; ikisi de dolu olmalı.
2. Teknolojiler `content/skills.ts`'teki anahtarlarla yazılır (`"nextjs"`, `"postgresql"` …). Yeni bir teknoloji önce oraya eklenir.
3. Canlı adresi varsa `liveUrl` ekle. `preview.mode: "iframe"` ancak o sitenin başlıkları portfolyoya izin veriyorsa ([docs/onizleme-izinleri.md](docs/onizleme-izinleri.md)); yoksa `"screenshots"`.
4. Görselleri `public/projects/<slug>/` klasörüne koy ([docs/proje-gorselleri.md](docs/proje-gorselleri.md)) ve `pnpm gorsel:manifest` çalıştır (derleme de çalıştırır). Canlı projeler için `pnpm screenshots:projects` eksik ekranları otomatik çeker.
5. `pnpm test`: eksik çeviri, bilinmeyen teknoloji, yanlış önizleme kipi ya da 4'ten fazla öne çıkan proje testte yakalanır.

### Deneyim ve çalışma biçimi

`content/experience.ts` (hikâye durakları, eskiden yeniye) ve `content/process.ts`. Tarih yalnızca bilinen kesinlikte yazılır: `"2026"` ya da `"2026-07"`.

### Kimlik

`content/profile.ts`: ad, unvan, tanıtım, e-posta, GitHub, LinkedIn, müsaitlik, eğitim. **Telefon alanı yoktur ve eklenmez** (BR-ICR-001; test eder).

### Fotoğrafı değiştirme

Şu an `src/assets/profile/hero.jpg` ve `about.jpg`, CV'deki portrenin (`CV-FOTO/talha-keskin-pp.jpeg`, 1600 × 1600) iki farklı kırpımı.

1. Hero: dikey 4:5, en az **1200 × 1500** px. Hakkımda: yatay 3:2, en az **1500 × 1000** px. İki rol için iki ayrı dosya ya da aynı çekimin iki farklı kırpımı (aynı dosya iki yerde kullanılmaz).
2. Önerilen ışık ve zemin: sade, açık nötr zemin, yumuşak gün ışığı, belden yukarı (konsept "Şartname kâğıdı").
3. Dosyaları **aynı adla** üzerine yaz. Kodda değişiklik gerekmez; boyutlar, bulanık yer tutucu ve AVIF / WebP sürümleri derlemede üretilir.
4. `pnpm test`: boyut, oran, iki dosyanın farklı olduğu ve konum (GPS) bilgisi olmadığı denetlenir. `pnpm gorsel:kontrol src/assets/profile` ile temas sayfasına bak.
5. Alt metinler `content/profile.ts` → `photo` (TR / EN).

### CV'yi yenileme

CV PDF'leri sitenin içeriğinden üretilir (telefon numarası içeremez). İçerik değişince:

```bash
NEXT_PUBLIC_SITE_URL=https://talha-keskin.vercel.app pnpm build   # PDF'teki adres üretim adresi olmalı
pnpm cv:pdf                                                      # public/cv/*.pdf (≤ 300 KB, ≤ 2 sayfa)
```

Ardından `public/cv/` klasörünü commit et. Betik, sayfada `localhost` geçiyorsa PDF üretmeyi reddeder. CI'daki `pnpm cv:check`, içerik değişip PDF değişmediyse uyarı verir.

## Yayın

Vercel'e Git entegrasyonuyla: her PR'a önizleme, `main`'e birleşince üretim. Ayrıntı: [docs/standartlar/16-ortamlar-ve-yayin.md](docs/standartlar/16-ortamlar-ve-yayin.md).

## Belgeler

- [Proje planı](PLAN.md) · [İlerleme](docs/ilerleme.md) · [Araştırma](docs/arastirma.md) · [ADR-0001](docs/adr/0001-veritabanisiz-statik-site.md)

## Lisans

Copyright © 2026 Hasan Talha Keskin. All rights reserved.
