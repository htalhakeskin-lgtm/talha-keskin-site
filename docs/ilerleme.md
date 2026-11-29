# İlerleme — Talha Keskin Kişisel Portfolyo

> **Son güncelleme:** 2026-11-30 · **Faz:** 5 (kalite kapıları işletildi) · **Sıradaki:** sahibindeki ⬜ maddeler, sonra `/web-proje portfolyo`

## Şu an

- **Durum:** D-01 … D-12 bitti ve yayında: https://talha-keskin.vercel.app (PR #6 – #14). Canlı siteye karşı işlev testleri 47 / 47 geçti (2026-11-29).
- **Talha'dan beklenenler:**
  1. ✅ Fotoğraflar CV portresinden alındı (K-34).
  2. Canlı adresi olmayan 7 projenin gizlenmiş görselleri → `public/projects/<slug>/` (docs/proje-gorselleri.md), ardından `pnpm gorsel:manifest`.
  3. Golden Börek: başlık değişikliği `main`'de (#141); imaj derlemesi ve sunucuda `deploy.sh` sende. Canlıya çıkınca `content/projects.ts` → `golden-borekcilik.preview.mode = "iframe"`, `pnpm embed:check`.
  4. ✅ Yazı tipi kararı ölçümle verildi (K-34). Açık: analitik (K-31).
- **Sıradaki adım:** `/web-proje kalite` (Faz 5: kalite kapılarının tamamı, gerçek cihazda deneme).

## Gözetimsiz çalışma notları

- 2026-11-27 — v0.1 varsayımlarla yazıldı; v0.2'de Q-01…Q-05 cevaplandı. Açık kalan tek nokta Q-06 (gerçek vercel.app adı).
- 2026-11-27 — Faz 3: yerelde 3000 portunu başka bir Node süreci kullanıyordu (dokunulmadı); e2e ve Lighthouse 3100'de koşturuldu (`E2E_BASE_URL`, `LHCI_PORT`).

## Dilimler

| No | Dilim | Kapsam (özellik / REQ) | Efor | Öncelik | Durum | 360 px | Test |
|---|---|---|---|---|---|---|---|
| D-01 | Tasarım sistemi + kabuk (başlık, mobil menü, alt bilgi + imza, 404, `/stil`, güvenlik başlıkları) | Z-çekirdek · REQ-001 · SCR-006, SCR-008 | M | P0 | ✅ Faz 3 ile | ✅ | responsive, seo, headers, gorsel-kalitesi, robots |
| D-02 | **Çok dilli altyapı**: next-intl, `/tr` `/en`, yerelleştirilmiş yollar, kök yönlendirme, dil seçici, `NEXT_LOCALE` hatırlama, hreflang | X-PRT-09 · REQ-002 · BR-I18N-002…005 | M | P0 | ✅ | ✅ | messages.test (3), i18n.spec (8), responsive/seo/headers iki dilde |
| D-03 | **İki dilli içerik verisi**: Zod şemalı `content/*.ts`, 15 proje TR + EN, telefon alanı yok | X-PRT-09b · REQ-003 · BR-I18N-001, 006 · BR-ICR-001 | M | P0 | ✅ | n/a (veri) | content.test (11): iki dil dolu, sözlük, BR-PRJ-001/002, Q-02, telefon taraması |
| D-04 | **Fotoğraf**: iki yer tutucu, `next/image`, hero öncelikli (`eager` + `fetchPriority`), hakkımda tembel, iki dilli alt metin, değiştirme kılavuzu | N-01 · REQ-004 · BR-IMG-001…004 | S | P0 | ✅ (hakkımda yerleşimi D-10'da) | ✅ | profile-photo.test (4), photo.spec (5) |
| D-05 | Ana sayfa: hero, kanıt şeridi, hikâye akışı, çalışma biçimi, iletişim | Z-07, N-02 · REQ-005 · SCR-001 | M | P0 | ✅ (öne çıkanlar + yetkinlik D-06, masa D-08) | ✅ | home.spec (3), format.test (formatPeriod) |
| D-06 | Proje listesi + filtre (URL'de) + yetkinlik haritası + öne çıkanlar | X-PRT-02, N-03 · REQ-006 · SCR-002 · BR-PRJ-002, 003 | M | P0 | ✅ | ✅ | project-filter.test (4), projects.spec (filtre, geri tuşu, boş durum, JS'siz, dil + sorgu) |
| D-07 | Proje detayı (vaka şablonu, önceki / sonraki) | X-PRT-01 · REQ-007 · SCR-003 · BR-PRJ-001, 004 | M | P0 | ✅ (önizleme alanı D-08) | ✅ | projects.spec (canlı bağlantı, BR-PRJ-001, breadcrumb + JSON-LD, sonraki) |
| D-08 | Canlı önizleme: başlat düğmesi, masaüstü / telefon, pencere, zaman aşımı, yedek galeri, açıklamalı masa | N-04 · REQ-008 · BR-PRV-002…004 | M | P0 | ✅ | ✅ | preview.spec (5, sahte canlı site), headers.spec (frame-src) |
| D-09 | Önizleme izinleri + görseller: `embed:check` (her köken), `gorsel:manifest` (adlandırma denetimi, EXIF temizliği, yer tutucu), `screenshots:projects` (yalnızca canlı, üstüne yazmaz). Kontrol listesi ve klasör kuralı belgeleri ✅ hazır | N-05 · REQ-009 · BR-PRV-001 · BR-IMG-005…007 | S | P0 | ✅ (8 canlı projenin 16 ekranı alındı) | n/a | embed-check.test (3); `embed:check` canlıda 7/7 ✅ |
| D-10 | **CV**: hakkımda sayfası, yazdırma sayfası, `cv:pdf` betiği, dile göre indirme | X-PRT-07 · REQ-010 · SCR-004, SCR-007 · BR-CV-001…005 | M | P0 | ✅ (TR 126 KB · EN 100 KB, 2'şer sayfa) | ✅ | cv.spec (6) |
| D-11 | İletişim (kopyala + mailto) + gizlilik sayfası + SEO katmanı (JSON-LD, OG, sitemap denetimi) | Z-12, N-06 · REQ-011 · SCR-005 | M | P0 | ✅ (analitik ve Plex'li OG ertelendi, K-31) | ✅ | contact-seo.spec (4), content.test (gizlilik iki dilde) |
| D-12 | Müsaitlik satırı + cila (hareket, boş durumlar, mikro metin) | X-PRT-05 · REQ-012 | S | P1 | ✅ | ✅ | contact-seo.spec, photo.spec (GK-14 ilk ekran) |

Efor: P0 29 + P1 1 = 30 / 30.

**Kapsam izlenebilirliği:**

| Plan satırı | Dilim |
|---|---|
| REQ-001, SCR-006, SCR-008 | D-01 |
| REQ-002 | D-02 |
| REQ-003 | D-03 |
| REQ-004 | D-04 |
| REQ-005, SCR-001 | D-05 |
| REQ-006, SCR-002 | D-06 |
| REQ-007, SCR-003 | D-07 |
| REQ-008 | D-08 |
| REQ-009 | D-09 |
| REQ-010, SCR-004, SCR-007 | D-10 |
| REQ-011, SCR-005 | D-11 |
| REQ-012 | D-12 |

## Etkin dilim planı

**D-02 — Çok dilli altyapı** (REQ-002 · BR-I18N-002…005)
- Kabul kriterleri: PLAN.md §5.2 (D-02 maddeleri).
- Dosyalar: `src/i18n/{routing,navigation,request}.ts`, `src/proxy.ts`, `messages/{tr,en}.json`, `src/global.d.ts`, `src/app/layout.tsx` (geçiş), `src/app/[locale]/{layout,page,not-found}.tsx`, `src/app/[locale]/[...rest]/page.tsx`, `src/app/[locale]/stil/`, `src/app/not-found.tsx`, `src/components/layout/locale-switcher.tsx`, başlık / alt bilgi / mobil menü, `src/lib/seo.ts` (hreflang), `sitemap.ts`, `robots.ts`, `next.config.ts` (eklenti).
- Kurallar: BR-I18N-002 (anahtar eşitliği), 003 (aynı sayfa + sorgu), 004 (çerez → Accept-Language → tr), 005 (`NEXT_LOCALE` 1 yıl).
- Testler: `src/i18n/messages.test.ts`, `tests/e2e/i18n.spec.ts`, `routes.ts` güncellemesi.
- Notlar: `/stil` inceleme sayfası `/tr/stil` olur, metni yalnızca Türkçe (noindex, üretimde 404).

## Görsel inceleme

| Tarih | Dilim / sayfa | GK maddesi | Bulgu | Durum |
|---|---|---|---|---|
| 2026-11-27 | Faz 3 / tüm sayfalar | GK-05, GK-15 | axe: vurgu ikincil zeminde 4,27:1; `--border-strong` 2,93:1 | ✅ düzeltildi (K-16) |
| 2026-11-27 | Faz 3 / `/stil` | GK-08, GK-09 | Ölçek kontrastı belirgin (72 / 16 px), Türkçe harfler doğru, vurgu tek kelimede | ✅ |
| 2026-11-27 | Faz 3 / `/` 390 px | GK-01 | Telefonda ilk ekranda baskın görsel yok (kabuk; fotoğraf henüz yok) | ⏳ D-04 + D-05 |
| 2026-11-27 | Faz 3 / başlık | — | Gezinmede geçici olarak yalnızca "Ana sayfa / İletişim" var | ⏳ D-06, D-10 |
| 2026-11-29 | D-04 / `/tr` 390 + 1440 | GK-01 | Fotoğraf telefonda ilk ekranda baskın; masaüstünde asimetrik iki sütun | ✅ |
| 2026-11-29 | D-04 / `/tr` 390 × 844 | GK-14 | Birincil düğme ilk ekranın hemen altında kalıyor | ✅ D-05: fotoğraf 38dvh |
| 2026-11-29 | D-05 / `/tr` 390 + 1440 | GK-11, GK-18 | Sahne düzenleri farklı (iki sütun · bant · zaman çizgisi · koyu ızgara); tek büyük efekt hikâye çizgisi, azaltılmış harekette statik | ✅ |
| 2026-11-29 | D-05 / çalışma biçimi | GK-16 | İki "kanıt" cümlesi kaynakta olmayan ayrıntı içeriyordu (masa gözlemi; "her proje denenebilir") | ✅ kaynağa göre düzeltildi |
| 2026-11-29 | D-06 / öne çıkanlar 1440 | GK-12 | Büyük kart sağdaki üç kartın yüksekliğine uzayıp altında büyük boşluk bırakıyordu | ✅ kapak kalan yüksekliği dolduruyor |
| 2026-11-29 | D-06 / `/tr/projeler` | GK-17 | 15 kartın kapağı aynı yer tutucu plaka | ✅ D-09: 8 kartta gerçek ekran; canlı adresi olmayan 7 proje Talha'nın görsellerini bekliyor |
| 2026-11-29 | D-08 / öne çıkanlar | GK-04 | Büyük kart kapağı uzun kutuda kırpılıp büyütülüyordu (1920 px dosya, 3289 px gerekiyordu) | ✅ büyük kart yatay: görsel 16:10 solda |
| 2026-11-29 | D-08 / ana sayfa | GK-03 | REVNAK ekranı hem kart kapağı hem masa posteri | ✅ masa, öne çıkanlarda olmayan VetFlow'u gösteriyor |
| 2026-11-29 | D-09 / Bütçe | — | Bütçe'nin canlı kökü giriş sayfası; kapak zayıf | ⏳ Talha `public/projects/butce-takip/cover.webp` verebilir |
| 2026-11-29 | D-07 / detay 390 + 1440 | GK-08, GK-10 | Satır uzunluğu metin genişliğinde, numaralı kararlar mono vurguyla; dokunma hedefleri (breadcrumb, teknoloji çipi) ≥ 44 px | ✅ |
| 2026-11-29 | D-10 / CV PDF | — | İlk üretilen PDF'te portfolyo adresi `localhost:3000` idi (yerel `.env.local` ile derlenmiş) | ✅ betik `localhost` görürse reddediyor; üretim adresiyle yeniden üretildi |
| 2026-11-29 | D-10 / `/tr/hakkimda` 1440 + 390 | GK-03, GK-11 | İkinci fotoğraf ayrı dosya ve kırpım; deneyim listesi ile eğitim / yetkinlik sütunu farklı düzende | ✅ |
| 2026-11-29 | D-11 / `/tr` 390 × 844 | GK-14 | Müsaitlik satırı birincil düğmeyi ilk ekranın altına itti (857 > 844 px) | ✅ satır düğmelerin altına, telefonda boşluklar sıkılaştı; ilk ekran testi eklendi |
| 2026-11-29 | D-11 / Lighthouse | WCAG 2.5.3, 1.3.1 | Dil seçicinin erişilebilir adı görünen "TR"yi içermiyordu; liste kartları h1 → h3 atlıyordu | ✅ ad "TR (Türkçeye geç)", liste kartları h2 |
| 2026-11-29 | D-02 / `/tr`, `/en` 390 + 1440 | GK-14, GK-15 | Dil seçici çerçeveli ikincil düğme (TR / EN, ≥ 44 px), hero'da tek birincil eylem; başlık tek satır | ✅ |

## Kalite kapısı raporu

**Faz 5 — 2026-11-30.** Kapsam izlenebilirliği: §5'teki 12 P0 / P1 satırı ve §6'daki 8 P0 ekranın hepsi bir dilime bağlı ve ✅ (yukarıdaki tablolar). ✅ geçti · 🟡 kısmen / sahibinde · ⬜ elle, yapılmadı · n/a uygulanmaz.

| Grup | Madde | Sonuç | Kanıt / not |
|---|---|---|---|
| 1 Mobil | 360–1536 px yatay kaydırma yok | ✅ | `responsive.spec` 14 rota × 6 genişlik (Chromium mobil + masaüstü) |
| 1 Mobil | Gerçek iPhone ve Android'de ana akış | 🟡 | Benzetim: Linux CI'da WebKit `iphone` + Chromium `mobile` / `desktop` → 454 geçti, 0 hata ([run 46317664764](https://github.com/htalhakeskin-lgtm/talha-keskin-site/actions/runs/46317664764), 2026-11-30). Gerçek cihazda deneme elle (Talha) |
| 2 Yasal | Gizlilik + çerez açıklaması yayında | ✅ | `/tr/gizlilik`, `/en/privacy`; aydınlatma metni n/a (form yok) |
| 2 Yasal | Onaysız üçüncü taraf betik yok | ✅ | `quality.spec`: 5 sayfada başka kökene tek istek yok |
| 2 Yasal | Yasal metin hukuki inceleme | ⬜ | Sahibinde; metin yalnızca sitenin yaptıklarını söylüyor (K-32) |
| 3 SEO | sitemap, robots, canonical, title/description, og:image | ✅ | `seo.spec` 11 sayfa; canlıda 38 adres, `index, follow` |
| 3 SEO | JSON-LD | ✅ / ⬜ | Person, WebSite, ProfilePage, BreadcrumbList, CreativeWork geçerli JSON (`contact-seo.spec`, `projects.spec`); Google Rich Results Test elle |
| 3 SEO | Kırık bağlantı yok; 404 doğru | ✅ | `quality.spec`: site haritasındaki her sayfanın tüm iç bağlantıları 200; dış 10 bağlantı 200 (LinkedIn 999 = bot engeli); 404 rotaları 404 |
| 3 SEO | Demo'da noindex, canlıda kaldırıldı | ✅ | `headers.spec` + canlı `index, follow` |
| 4 Erişilebilirlik | axe ciddi / kritik yok | ✅ | 14 rota × 2 genişlik; Lighthouse a11y 1,00 |
| 4 Erişilebilirlik | Klavye turu | ✅ | `quality.spec`: kısayol bağlantısı, 12 odak adımında görünür halka, filtre çipi, mobil menü Esc; önizleme penceresi Esc (`preview.spec`) |
| 4 Erişilebilirlik | Kontrast: tüm token çiftleri AA | ✅ | `contrast.test` 15 çift (metin ≥ 4,5, sınır ≥ 3) |
| 5 Performans | Lighthouse mobil | ✅ / 🟡 | Perf 0,93–1,00 · A11y 1 · BP 1 (SEO yalnızca canlıda indekslenir). Lab LCP fotoğraflı sayfalarda 2,9–3,2 sn (K-34) |
| 5 Performans | İlk yük JS ≤ taban + 40 KB | ✅ | 195–198 KB / 215 KB |
| 6 Güvenlik | Güvenlik başlıkları | ✅ | `headers.spec`; `frame-src` tam liste, `frame-ancestors 'none'` |
| 6 Güvenlik | Depoda gizli bilgi yok (tüm geçmiş) | ✅ | gitleaks: no leaks |
| 6 Güvenlik | Açıklı bağımlılık yok | ✅ | `pnpm audit` temiz |
| 7 İşlevsellik | Demo senaryosu (PLAN §18) | ✅ | 11 adım `i18n`, `projects`, `preview`, `cv`, `contact-seo` speclerinde; canlıya karşı 47 / 47 |
| 8 Testler | CI yeşil, izlenebilirlik | ✅ | 50 birim + ~330 e2e |
| 9 İçerik | Yer tutucu yok; alt metinler; kaynak kaydı | 🟡 | Canlı adresi olmayan 7 projede ad plakası + "Ekran görüntüleri yakında eklenecek" (Talha'nın gizlenmiş görselleri bekleniyor); diğer her şey ✅ |
| 9 İçerik | İmza | ✅ | Her sayfada "Created by Talha Keskin" |
| 10 Belgeler | README, .env.example, plan, ilerleme | ✅ | |
| 11 Yayın | Ortam değişkenleri, HTTPS | ✅ | Vercel üretim |
| 11 Yayın | Alan adı | n/a | `vercel.app` (K-21) |
| 11 Yayın | Uptime / hata izleme | ⬜ | Hesap gerektiriyor (Talha): ör. UptimeRobot `https://talha-keskin.vercel.app/tr` |
| 11 Yayın | Search Console + Bing, sitemap gönderimi | ⬜ | Talha'nın Google / Microsoft hesabı gerekli |
| 12 Portfolyo | `portfolyo/` çıktıları | ⬜ | Faz 7 |
| 13 Görsel | Konsept, stil karosu, GK maddeleri | ✅ | Her dilimde 1440 + 390 incelemesi (Görsel inceleme tablosu); açık GK: yalnızca GK-17 (7 proje görseli) |
| 13 Görsel | Keskinlik, kırık / tekrar görsel yok | ✅ | `gorsel-kalitesi.spec` (gerçek fotoğraf dahil) |
| 13 Görsel | Görsel kaynak kaydı | ✅ | `docs/gorsel-kaynaklari.md` |

## Bilinen sorunlar

- Golden Börek'in başlık değişikliği `main`'de (#141) ama canlıda değil: imaj GitHub Actions'ta derleniyor ve özel depolarda Actions **ödeme / harcama limiti** yüzünden çalışmıyor; ardından sunucuda `deploy.sh` gerekiyor.
- GitHub Actions özel depolarda (golden-borekcilik, levha-dovme-piercing, …) fatura sorunu yüzünden hiç başlamıyor; Levha PR'ı yerel lint / tip / biçim / başlık değerlendirmesiyle birleştirildi.
- Bütçe deposunun PR iş akışında e2e 2 Kasım'dan beri her seferinde iptal (muhtemelen aynı pnpm sinyal sorunu, K-24); düzeltme önerisi açık.
- Bütçe yerel kopyasında gönderilmemiş bir docs commit'i (`778b4ac`) ve çakışan yerel docs değişiklikleri var; yerel kopyaya dokunulmadı.
- VetFlow'da `frame-ancestors` yok: herkes çerçeveleyebiliyor (tıklama tuzağı). Kontrol listesinde sıkılaştırma önerildi.
- WebKit (Playwright) Windows'ta mobil benzetimde `innerWidth`'i %80 raporluyor; bu makinedeki `iphone` sonuçları geçersiz. CSP `upgrade-insecure-requests` artık yalnızca Vercel'de (http test sunucusunda WebKit CSS'i https'e yükseltip sayfayı stilsiz bırakıyordu).
- Lighthouse mobil (lab, 3 koşu medyanı, 2026-11-30): `/tr` 0,93 · LCP 3,2 sn; `/en/projects` 1,00 · 0,77 sn; `/tr/hakkimda` 0,95 · 2,86 sn. Kalan gecikme yalnızca fotoğrafın LCP olduğu sayfalarda ve benzetimden (kısıtlamasız ölçümde fotoğraf 0,28 sn'de yükleniyor). `swap` / `optional` farkı ölçülemedi → tema korundu (K-34).

## Dersler

- 2026-11-27 · Plan · Önizleme fikri, hedef sitelerin `frame-ancestors` / `X-Frame-Options` başlıklarına bağlı; araştırma fazında `curl -I` ile kontrol edilmeseydi geliştirmede fark edilecekti → portfolyo sektör modülüne "iframe ile önizlenecek siteler için başlık denetimi" notu önerilir (20-gorsel-kalite değil, X-PRT §8).
- 2026-11-27 · Faz 3 · İskeletin `pnpm-workspace.yaml`'ı `ignoredBuiltDependencies` kullanıyor; pnpm 12 bunu tanımıyor ve `ERR_PNPM_IGNORED_BUILDS` ile duruyor → iskelet `allowBuilds: { pkg: false }` biçimine geçmeli (iskelet/README §3 tuzaklar).
- 2026-11-27 · Faz 3 · `@lhci/cli` 0.16.1 kayıtta olmayan `devtools-protocol` sürümüne bağlı, kurulamıyor; 0.15.1'in alt bağımlılıklarında yüksek açıklar var → iskelette `overrides` + gerekçeli `auditConfig` örneği (iskelet/README §3).
- 2026-11-27 · Faz 3 · Erişilebilirlik testi sr-only "İçeriğe geç" bağlantısını 1 px hedef sayıyor → kısayol bağlantısı tam boyutta, ekranın üstüne kaydırılarak gizlenmeli (iskelet kök yerleşim örneği).
- 2026-11-27 · Faz 3 · Plan aşamasında hesaplanan vurgu kontrastı yalnızca ana zemine göreydi; ikincil zeminde AA altına düştü → plan §11.2 kontrastları **her yüzey zeminine** göre yazılmalı (20-gorsel-kalite §2).
- 2026-11-27 · Faz 3 · Yerelde 3000 portu başka uygulamadayken Playwright `reuseExistingServer` ve Lighthouse yanlış uygulamayı ölçebilirdi → iskelette port ayarlanabilir olmalı (`E2E_BASE_URL`'den port, `LHCI_PORT`).
- 2026-11-28 · Yayın · pnpm 12, `pnpm start` ile başlatılan Next sunucusuna SIGTERM iletmiyor; Playwright testleri bitirdi ama sunucu kapanmadığı için CI işi zaman aşımına kadar asılı kaldı → iskelet `playwright.config.ts` ve `lighthouserc.js` sunucuyu `node node_modules/next/dist/bin/next` ile başlatmalı + CI'da `list` raporlayıcısı ve adım zaman aşımı (iskelet/README §3).
- 2026-11-28 · Yayın · İskeletin `protect-main.sh` kancası boş depoya ilk `main` gönderimini de reddediyor → yalnızca uzak `main` yokken (sıfır SHA) izin veren istisna eklendi; iskelete taşınmalı.
- 2026-11-28 · Yayın · `vercel deploy`, git'in izlemediği ama `.gitignore`'da da olmayan dosyaları yükler: doğrulama için klonda `pnpm install` çalıştırınca oluşan `pnpm-lock.yaml` npm projesini pnpm ile derletti ve derleme düştü → CLI yayını her zaman hiçbir şey kurulmamış, temiz bir klondan yapılmalı.
- 2026-11-28 · Yayın · CLI ile yayınlanan projelerde canlı sürüm commit edilmemiş değişiklik içerebilir (Diyetisyen'de imza) → temiz klondan yayından önce canlı çıktı ile depo karşılaştırılmalı.
- 2026-11-28 · Yayın · Vercel yeni projede çerçeveyi "Other" ve Node 26 seçebiliyor → iskelete `vercel.json` (`framework`, `regions`) ve `engines.node` eklenmeli.
