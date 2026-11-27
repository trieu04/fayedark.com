/** Thông tin không phụ thuộc ngôn ngữ. Chuỗi hiển thị nằm ở src/i18n/ui.ts. */
export const site = {
  name: 'FayeDark',
  url: 'https://fayedark.com',
  email: 'hello@fayedark.com',
  legalName: 'FayeDark',
  social: {
    github: 'https://github.com/trieu04',
    tiktok: 'https://www.tiktok.com/@devtart',
    blog: 'https://blog.fayedark.com',
  },
} as const;

export type Member = {
  handle: string;
  name: string;
  /** Vai trò theo ngôn ngữ nằm ở src/i18n/home.ts (roles.<handle>) */
  github: string;
  links: { label: string; href: string }[];
};

/** Thành viên. Avatar lấy từ github.com/<handle>.png (đã mở trong CSP img-src). */
export const members: Member[] = [
  {
    handle: 'trieu04',
    name: 'Quoc Trieu',
    github: 'https://github.com/trieu04',
    links: [
      { label: 'GitHub', href: 'https://github.com/trieu04' },
      { label: 'devt.vn', href: 'https://devt.vn' },
    ],
  },
  {
    handle: 'tgiap04',
    name: 'Tobie',
    github: 'https://github.com/tgiap04',
    links: [{ label: 'GitHub', href: 'https://github.com/tgiap04' }],
  },
];

/** Slug sản phẩm không được trùng các route hệ thống hoặc mã ngôn ngữ. */
export const RESERVED_SLUGS = [
  'about', 'contact', 'privacy', 'terms', 'api', 'blog', 'products',
  '404', 'sitemap-index', 'robots', 'favicon', '_astro',
  'vi', 'en',
];
