import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { RESERVED_SLUGS } from '@/lib/site';

/** id = đường dẫn file không đuôi ('vi/flow'), để bản vi và en của cùng slug không trùng id. */
const idFromPath = ({ entry }: { entry: string }) => entry.replace(/\.(md|mdx)$/, '');

const cta = z.object({ label: z.string(), href: z.string() });

/** Các khối (section) có sẵn cho trang sản phẩm. Thêm khối mới: thêm schema ở đây + component trong src/blocks. */
const section = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('hero'),
    eyebrow: z.string().optional(),
    title: z.string().optional(),
    subtitle: z.string().optional(),
    cta: cta.optional(),
    secondaryCta: cta.optional(),
  }),
  z.object({
    type: z.literal('features'),
    title: z.string().optional(),
    items: z.array(z.object({ icon: z.string().default('spark'), title: z.string(), text: z.string() })),
  }),
  z.object({
    type: z.literal('steps'),
    title: z.string().optional(),
    items: z.array(z.object({ title: z.string(), text: z.string() })),
  }),
  z.object({
    type: z.literal('pricing'),
    title: z.string().optional(),
    plans: z.array(
      z.object({
        name: z.string(),
        price: z.string(),
        period: z.string().optional(),
        features: z.array(z.string()),
        cta: cta.optional(),
        highlighted: z.boolean().default(false),
      }),
    ),
  }),
  z.object({
    type: z.literal('faq'),
    title: z.string().optional(),
    items: z.array(z.object({ q: z.string(), a: z.string() })),
  }),
  z.object({
    type: z.literal('cta'),
    title: z.string(),
    text: z.string().optional(),
    cta: cta.optional(),
  }),
  /** Chèn phần nội dung Markdown/MDX (body của file) tại vị trí này. */
  z.object({ type: z.literal('content') }),
]);

/**
 * Mỗi ngôn ngữ một thư mục: products/vi/flow.md, products/en/flow.md.
 * Bản dịch thiếu sẽ tự dùng bản tiếng Việt. Các trường kỹ thuật (slug, url, theme…) nên giống nhau giữa các bản.
 */
const products = defineCollection({
  loader: glob({ pattern: '*/*.{md,mdx}', base: './src/content/products', generateId: idFromPath }),
  schema: z.object({
    name: z.string(),
    slug: z
      .string()
      .regex(/^[a-z0-9-]+$/, 'Slug chỉ gồm chữ thường, số và dấu gạch ngang')
      .refine((s) => !RESERVED_SLUGS.includes(s), 'Slug trùng route hệ thống'),
    tagline: z.string(),
    description: z.string(),
    url: z.url(),
    /** Nhãn ngắn hiển thị trên card, vd. "Code editor" */
    kind: z.string().optional(),
    tags: z.array(z.string()).default([]),
    /** Repo mã nguồn (nếu open source) */
    repo: z.url().optional(),
    /** GitHub handle của người phụ trách, khớp với site.members */
    maintainers: z.array(z.string()).default([]),
    /** Câu tiêu đề lớn trên trang chủ. Bọc *chữ* để hiển thị serif nghiêng. */
    headline: z.string().optional(),
    /** 3–4 tính năng: tiêu đề ngắn + một dòng giải thích */
    features: z.array(z.object({ title: z.string(), text: z.string().optional() })).default([]),
    /** Nhãn nút chính (link tới url). Bỏ trống = "Truy cập" */
    ctaLabel: z.string().optional(),
    /** Vùng trên trang chủ: work (công cụ dev), share (chia sẻ), life (đời sống) */
    area: z.enum(['work', 'share', 'life']).default('work'),
    status: z.enum(['live', 'beta', 'coming-soon']).default('live'),
    order: z.number().default(100),
    /** false = card trên trang chủ link thẳng sang app, không sinh trang /slug */
    hasPage: z.boolean().default(true),
    theme: z.object({ accent: z.string().regex(/^#[0-9a-fA-F]{6}$/).default('#8B5CF6') }).default({ accent: '#8B5CF6' }),
    seo: z.object({ title: z.string().optional(), description: z.string().optional() }).default({}),
    sections: z.array(section).default([{ type: 'hero' }, { type: 'content' }]),
  }),
});

/** Mỗi ngôn ngữ một thư mục: legal/vi/privacy.md, legal/en/privacy.md */
const legal = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/legal', generateId: idFromPath }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date(),
  }),
});

export const collections = { products, legal };
export type Section = z.infer<typeof section>;
