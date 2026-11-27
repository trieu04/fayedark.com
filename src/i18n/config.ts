export const LOCALES = ['vi', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'vi';

/** Mã ngôn ngữ đầy đủ cho <html lang>, hreflang, định dạng ngày. */
export const LOCALE_TAGS: Record<Locale, string> = { vi: 'vi-VN', en: 'en-US' };
export const LOCALE_NAMES: Record<Locale, string> = { vi: 'Tiếng Việt', en: 'English' };

export function isLocale(x: unknown): x is Locale {
  return typeof x === 'string' && (LOCALES as readonly string[]).includes(x);
}

/** Thêm prefix ngôn ngữ: ('/about', 'en') → '/en/about'; ngôn ngữ mặc định không có prefix. Giữ nguyên link ngoài. */
export function localizePath(path: string, lang: Locale): string {
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;
  const [p, hash = ''] = path.split('#');
  const clean = (p || '/').startsWith('/') ? p || '/' : `/${p}`;
  const out = lang === DEFAULT_LOCALE ? clean : `/${lang}${clean === '/' ? '' : clean}`;
  return hash ? `${out || '/'}#${hash}` : out || '/';
}

/** Chuẩn hoá pathname lúc build ('/en.html', '/flow/index.html', '/about/') → '/en', '/flow', '/about'. */
export function cleanPath(pathname: string): string {
  const p = pathname.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/+$/, '');
  return p || '/';
}

/** Bỏ prefix ngôn ngữ khỏi pathname: '/en/flow' → '/flow'. */
export function stripLocale(pathname: string): string {
  pathname = cleanPath(pathname);
  const seg = pathname.split('/')[1];
  if (isLocale(seg) && seg !== DEFAULT_LOCALE) return pathname.slice(seg.length + 1) || '/';
  return pathname || '/';
}

export function getLangFromUrl(url: URL): Locale {
  const seg = cleanPath(url.pathname).split('/')[1];
  return isLocale(seg) ? seg : DEFAULT_LOCALE;
}

/** Dùng trong getStaticPaths của các trang nằm dưới src/pages/[...locale]/ */
export function localeParams() {
  return LOCALES.map((lang) => ({
    params: { locale: lang === DEFAULT_LOCALE ? undefined : lang },
    props: { lang },
  }));
}

/** Link do người viết nội dung nhập ('/contact', '#pricing', 'https://…') → thêm prefix ngôn ngữ nếu là link nội bộ chưa có prefix. */
export function localizeHref(href: string, lang: Locale): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const seg = href.split(/[/?#]/)[1];
  return isLocale(seg) ? href : localizePath(href, lang);
}
