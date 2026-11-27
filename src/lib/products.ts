import { getCollection, type CollectionEntry } from 'astro:content';
import { DEFAULT_LOCALE, localizePath, type Locale } from '@/i18n/config';

export type ProductEntry = CollectionEntry<'products'>;
export type Product = ProductEntry & { lang: Locale; isFallback: boolean };

/** Ngôn ngữ của entry suy ra từ thư mục: products/en/flow.md → 'en' */
const entryLang = (e: { id: string }) => e.id.split('/')[0] as Locale;

/**
 * Danh sách sản phẩm cho một ngôn ngữ. Nếu sản phẩm chưa có bản dịch,
 * dùng bản của ngôn ngữ mặc định (isFallback = true).
 */
export async function getProducts(lang: Locale): Promise<Product[]> {
  const all = await getCollection('products');
  const bySlug = new Map<string, Product>();
  for (const e of all) {
    const l = entryLang(e);
    if (l !== lang && l !== DEFAULT_LOCALE) continue;
    const current = bySlug.get(e.data.slug);
    if (!current || (l === lang && current.isFallback)) {
      bySlug.set(e.data.slug, { ...e, lang: l, isFallback: l !== lang });
    }
  }
  return [...bySlug.values()].sort(
    (a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name),
  );
}

/** Link card sản phẩm: trang giới thiệu nội bộ nếu có, nếu không thì sang app. */
export function productHref(p: Product, lang: Locale): string {
  return p.data.hasPage ? localizePath(`/${p.data.slug}`, lang) : p.data.url;
}
