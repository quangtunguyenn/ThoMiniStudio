import { ScrollTrigger } from './gsap';

// Hàm có trong tài liệu của GSAP nhưng thiếu ở file kiểu dữ liệu
type Movable = ScrollTrigger & { setPositions(start: number, end: number): void };

let shifting = false;
/** Lenis gọi hàm này mỗi khi cuộn. Đang bù vị trí thì bỏ qua, vì lúc đó vị trí của các hiệu ứng chưa khớp. */
export const updateTriggers = () => { if (!shifting) ScrollTrigger.update(); };

/**
 * Đổi chiều cao của `spacer` (và bù vị trí cuộn, nếu cần) mà các hiệu ứng nằm phía sau không hề hay biết.
 * ScrollTrigger nhớ vị trí tuyệt đối của từng hiệu ứng, nên phải dời chúng đúng bằng phần chênh ngay trong lượt này;
 * chờ tới lần đo lại sau thì hiệu ứng sẽ nhảy sai chỗ trong lúc trang còn đang cuộn.
 */
export function shiftPage(spacer: HTMLElement, change: () => void) {
  const before = spacer.offsetHeight;
  shifting = true;
  change();
  shifting = false;
  const d = spacer.offsetHeight - before;
  if (!d) return;
  ScrollTrigger.clearScrollMemory(); // buộc đọc lại vị trí cuộn vừa bù
  ScrollTrigger.getAll().forEach((st) => {
    const el = st.trigger;
    if (el && spacer.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) (st as Movable).setPositions(st.start + d, st.end + d);
  });
}
