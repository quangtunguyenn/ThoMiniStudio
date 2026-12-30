// Các bề rộng ảnh được tạo sẵn. Script build-images và component Photo cùng dùng nên luôn khớp nhau.
const AVIF = [160, 320, 480, 640, 828, 1080, 1440, 1920, 2560];
const WEBP = [320, 640, 1080, 1920]; // chỉ cho máy cũ không đọc được AVIF
const upTo = (list: number[], w: number) => [...list.filter((x) => x < w * 0.86), Math.min(w, 2560)];
export const widths = (w: number, ext: 'avif' | 'webp') => upTo(ext === 'avif' ? AVIF : WEBP, w);
