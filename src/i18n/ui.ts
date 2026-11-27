import { DEFAULT_LOCALE, type Locale } from './config';

/**
 * Chuỗi giao diện. Thêm ngôn ngữ mới: thêm locale vào config.ts và một object ở đây.
 * `vi` là bản gốc; các ngôn ngữ khác phải đủ key (TypeScript sẽ báo lỗi nếu thiếu).
 */
const vi = {
  'site.tagline': 'Built for work. Made for life.',
  'site.description': 'Fayedark làm công cụ cho developer và ứng dụng cho cuộc sống thường ngày.',
  'site.address': 'Việt Nam',

  'nav.products': 'Sản phẩm',
  'nav.members': 'Đội ngũ',
  'nav.about': 'Giới thiệu',
  'nav.contact': 'Liên hệ',
  'nav.skip': 'Bỏ qua tới nội dung',
  'nav.menu': 'Mở menu',
  'nav.main': 'Điều hướng chính',
  'nav.language': 'Ngôn ngữ',

  'footer.products': 'Sản phẩm',
  'footer.company': 'Fayedark',
  'footer.legal': 'Pháp lý',
  'footer.privacy': 'Chính sách bảo mật',
  'footer.terms': 'Điều khoản sử dụng',


  'product.learnMore': 'Tìm hiểu thêm →',
  'product.openApp': 'Truy cập',
  'product.status.beta': 'Early access',
  'product.status.coming-soon': 'Sắp ra mắt',
  'product.tryNow': 'Dùng thử ngay',
  'product.tryFree': 'Dùng thử miễn phí',
  'product.start': 'Bắt đầu',
  'block.pricing': 'Bảng giá',
  'block.faq': 'Câu hỏi thường gặp',

  'about.title': 'Giới thiệu',
  'about.description': 'Fayedark là ai, chúng tôi làm gì và vì sao.',
  'about.cta.title': 'Muốn hợp tác hoặc gia nhập đội ngũ?',
  'about.cta.text': 'Chúng tôi luôn sẵn sàng trò chuyện.',

  'contact.title': 'Liên hệ',
  'contact.description': 'Liên hệ đội ngũ Fayedark về sản phẩm, hợp tác hoặc hỗ trợ.',
  'contact.heading': 'Chúng tôi có thể giúp gì?',
  'contact.text': 'Điền form, chúng tôi sẽ phản hồi trong 1–2 ngày làm việc.',
  'contact.email': 'Email',
  'contact.address': 'Địa chỉ',

  'form.name': 'Họ tên',
  'form.email': 'Email',
  'form.company': 'Công ty',
  'form.product': 'Sản phẩm quan tâm',
  'form.productGeneral': 'Chung / khác',
  'form.message': 'Nội dung',
  'form.consentBefore': 'Tôi đồng ý để Fayedark xử lý thông tin trên nhằm phản hồi yêu cầu, theo',
  'form.consentAfter': '.',
  'form.submit': 'Gửi liên hệ',
  'form.sending': 'Đang gửi…',
  'form.success': 'Cảm ơn bạn! Chúng tôi sẽ phản hồi trong 1–2 ngày làm việc.',
  'form.error': 'Không gửi được, vui lòng thử lại.',

  'legal.updated': 'Cập nhật lần cuối:',
  'legal.fallback': 'Bản dịch chưa sẵn sàng, đang hiển thị bản gốc.',

  '404.title': 'Không tìm thấy trang',
  '404.text': 'Có thể đường dẫn đã thay đổi hoặc bị gõ nhầm.',
  '404.home': 'Về trang chủ',
} as const;

type Dict = {
  [K in keyof typeof vi]: string;
};

const en: Dict = {
  'site.tagline': 'Built for work. Made for life.',
  'site.description': 'Fayedark makes tools for developers and apps for everyday life.',
  'site.address': 'Vietnam',

  'nav.products': 'Products',
  'nav.members': 'Team',
  'nav.about': 'About',
  'nav.contact': 'Contact',
  'nav.skip': 'Skip to content',
  'nav.menu': 'Open menu',
  'nav.main': 'Main navigation',
  'nav.language': 'Language',

  'footer.products': 'Products',
  'footer.company': 'Fayedark',
  'footer.legal': 'Legal',
  'footer.privacy': 'Privacy Policy',
  'footer.terms': 'Terms of Service',


  'product.learnMore': 'Learn more →',
  'product.openApp': 'Visit',
  'product.status.beta': 'Early access',
  'product.status.coming-soon': 'Coming soon',
  'product.tryNow': 'Try it now',
  'product.tryFree': 'Start for free',
  'product.start': 'Get started',
  'block.pricing': 'Pricing',
  'block.faq': 'Frequently asked questions',

  'about.title': 'About',
  'about.description': 'Who Fayedark is, what we do and why.',
  'about.cta.title': 'Want to partner with us or join the team?',
  'about.cta.text': "We're always happy to chat.",

  'contact.title': 'Contact',
  'contact.description': 'Get in touch with the Fayedark team about products, partnerships or support.',
  'contact.heading': 'How can we help?',
  'contact.text': "Fill in the form and we'll get back to you within 1–2 business days.",
  'contact.email': 'Email',
  'contact.address': 'Address',

  'form.name': 'Full name',
  'form.email': 'Email',
  'form.company': 'Company',
  'form.product': 'Product of interest',
  'form.productGeneral': 'General / other',
  'form.message': 'Message',
  'form.consentBefore': 'I agree that Fayedark may process this information to respond to my request, per the',
  'form.consentAfter': '.',
  'form.submit': 'Send message',
  'form.sending': 'Sending…',
  'form.success': "Thank you! We'll get back to you within 1–2 business days.",
  'form.error': 'Could not send, please try again.',

  'legal.updated': 'Last updated:',
  'legal.fallback': 'Translation not available yet; showing the original version.',

  '404.title': 'Page not found',
  '404.text': 'The link may have changed or been mistyped.',
  '404.home': 'Back to home',
};

export const ui: Record<Locale, Dict> = { vi, en };
export type UIKey = keyof typeof vi;

export function useTranslations(lang: Locale) {
  return function t<K extends UIKey>(key: K): Dict[K] {
    return (ui[lang]?.[key] ?? ui[DEFAULT_LOCALE][key]) as Dict[K];
  };
}
