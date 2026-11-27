import type { Locale } from './config';

/**
 * Nội dung trang chủ. Bọc *chữ* để hiển thị serif nghiêng (giọng "Life").
 * \n = xuống dòng.
 */
const vi = {
  heroTitle: 'Công cụ cho giờ làm.\n*Khoảng lặng cho giờ nghỉ.*',
  heroText: 'Chúng tôi làm ra những thứ cho công việc, và tạo nên cảm xúc cho cuộc sống.',
  markLabel: 'Đổi chế độ Work / Life',
  markHint: 'Nhấn chữ F',
  modes: { both: 'Work + Life', work: 'Work', life: 'Life' },

  workText: 'Công cụ cho developer.',
  sourceLabel: 'Mã nguồn',
  blogText: 'Ghi chép và chia sẻ.',
  lifeText: 'Cho đời sống thường ngày.',
  artHint: 'Di chuột để vẽ',

  team: 'Đội ngũ',
  teamName: 'Họ tên',
  teamRole: 'Vai trò',
  teamFocus: 'Phụ trách',
  joinTitle: 'Chỗ này dành cho bạn',
  joinText: 'Thích làm công cụ cho developer hay sản phẩm nhỏ cho cuộc sống? Cùng làm với chúng tôi.',
  joinCta: 'Liên hệ',
  roles: { trieu04: 'Software Engineer', tgiap04: 'Software Engineer' } as Record<string, string>,
};

type Home = typeof vi;

const en: Home = {
  heroTitle: 'Tools for the work.\n*Room for the life.*',
  heroText: 'We build things for work, and make feelings for life.',
  markLabel: 'Switch Work / Life mode',
  markHint: 'Click the F',
  modes: { both: 'Work + Life', work: 'Work', life: 'Life' },

  workText: 'Tools for developers.',
  sourceLabel: 'Source code',
  blogText: 'Notes and sharing.',
  lifeText: 'For everyday life.',
  artHint: 'Move your cursor to draw',

  team: 'Team',
  teamName: 'Name',
  teamRole: 'Role',
  teamFocus: 'Focus',
  joinTitle: 'This spot is yours',
  joinText: 'Enjoy building developer tools or small products for everyday life? Build them with us.',
  joinCta: 'Get in touch',
  roles: { trieu04: 'Software Engineer', tgiap04: 'Software Engineer' },
};

export const home: Record<Locale, Home> = { vi, en };
