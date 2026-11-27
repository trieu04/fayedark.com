# Fayedark — Landing page

Astro 7 (static) + Tailwind 4 + Cloudflare Pages Functions. Song ngữ **vi** (mặc định, `/`) và **en** (`/en/...`).

## Chạy

```bash
npm install
npm run dev        # http://localhost:4321 — trang tĩnh (form API không chạy ở đây)
npm run build      # astro check + build ra dist/
cp .dev.vars.example .dev.vars
npm run preview    # wrangler: http://localhost:8788 — có cả /api/contact
```

## Cấu trúc

```
src/
├─ i18n/config.ts        # danh sách ngôn ngữ, localizePath, localizeHref…
├─ i18n/ui.ts            # chuỗi giao diện theo ngôn ngữ
├─ content/
│  ├─ products/<lang>/<slug>.md(x)   # mỗi file = 1 trang sản phẩm
│  └─ legal/<lang>/{privacy,terms}.md
├─ content.config.ts     # schema (zod) cho products, legal, các khối section
├─ blocks/               # Hero, Features, Steps, Pricing, Faq, Cta (+ index.ts)
├─ components/           # Header, Footer, ProductCard, ContactForm, LanguageSwitcher, Icon
├─ layouts/              # BaseLayout (SEO, hreflang, JSON-LD), LegalLayout
└─ pages/[...locale]/    # 1 file cho mọi ngôn ngữ: index, about, contact, privacy, terms, [slug]
functions/api/contact.ts # POST /api/contact (honeypot, Turnstile, rate limit, zod, Resend, D1)
public/_headers          # CSP, HSTS… cho Cloudflare Pages
```

## Thêm sản phẩm mới

1. Tạo `src/content/products/vi/<slug>.md` (copy từ `flow.md`). Trang có tại `/<slug>`.
2. (Tuỳ chọn) tạo `src/content/products/en/<slug>.md` → `/en/<slug>`. Chưa có bản dịch thì `/en/<slug>` dùng nội dung tiếng Việt.
3. Menu, card trang chủ, footer, sitemap, dropdown trong form liên hệ tự cập nhật.

Ba cấp tuỳ biến:

| Cấp | Cách làm |
|---|---|
| Mẫu | Chọn/sắp xếp `sections` trong frontmatter, đổi `theme.accent` |
| MDX | Đổi đuôi `.mdx`, nhúng component tương tác vào phần nội dung (`type: content`) |
| Riêng hoàn toàn | Tạo `src/pages/[...locale]/<slug>.astro` (ưu tiên hơn `[slug].astro`) |

`hasPage: false` → card link thẳng sang `url` của app, không sinh trang.
Slug không được trùng route hệ thống hoặc mã ngôn ngữ (`RESERVED_SLUGS` trong `src/lib/site.ts`) — build sẽ báo lỗi.

Thêm loại khối mới: thêm schema vào `section` trong `content.config.ts` → tạo component trong `src/blocks/` → khai báo trong `src/blocks/index.ts` → thêm chuỗi vào `ui.ts` nếu có.

## Thêm ngôn ngữ mới (vd. `ja`)

1. `src/i18n/config.ts`: thêm vào `LOCALES`, `LOCALE_TAGS`, `LOCALE_NAMES`.
2. `src/i18n/ui.ts`: thêm object `ja` (TypeScript báo nếu thiếu key).
3. `astro.config.mjs`: thêm vào `i18n.locales` và `sitemap.i18n.locales`.
4. `functions/api/contact.ts`: thêm `MSG.ja`.
5. Thêm nội dung `content/*/ja/` (không bắt buộc — thiếu sẽ dùng tiếng Việt).

## Triển khai (Cloudflare Pages)

1. Kết nối repo → build command `npm run build`, output `dist`.
2. Biến môi trường (Settings → Variables): `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`, `TURNSTILE_SECRET_KEY` (secret) và `PUBLIC_TURNSTILE_SITE_KEY` (build).
3. Resend: xác minh domain `fayedark.com` (SPF/DKIM).
4. Tuỳ chọn: KV `RATE_LIMIT` và D1 `DB` (xem `wrangler.toml`, `schema.sql`).

## Việc cần làm trước khi go-live

- [ ] Thay nội dung mẫu (sản phẩm, About, thông tin pháp nhân trong `src/lib/site.ts`)
- [ ] Luật sư rà soát Privacy/Terms (NĐ 13/2023, GDPR nếu có người dùng EU)
- [ ] Ảnh `public/og-default.png` (1200×630), logo thật
- [ ] Key Turnstile/Resend thật
- [ ] Analytics (Plausible/Umami) — nhớ bổ sung domain vào CSP trong `public/_headers`
