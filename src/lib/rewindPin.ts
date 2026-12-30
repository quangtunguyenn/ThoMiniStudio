'use client';
import { getLenis, scrollToY } from '@/components/SmoothScroll';
import { gsap, ScrollTrigger } from './gsap';

/**
 * Ghim một section và chạy hiệu ứng theo cuộn, với hai tốc độ:
 *  - cuộn xuống: đi hết hiệu ứng trong `full` màn hình
 *  - cuộn lên:   tua ngược toàn bộ trong tối đa `rewind` màn hình
 *
 * Quãng ghim (chiều cao của spacer) gồm hai đoạn quanh vị trí hiện tại: `a` ở phía trên, `b` ở phía dưới.
 * Mỗi khi trang đứng yên, hai đoạn được chia lại và vị trí cuộn được bù đúng phần chênh,
 * nên mắt không thấy gì thay đổi nhưng quãng cuộn ngược đã ngắn đi.
 */
type Options = { id: string; root: HTMLElement; spacer: HTMLElement; full: number; rewind: number; render: (p: number) => void };
type Saved = { a: number; b: number; s: number };

const REST_MS = 150;
// Cuộn ngược: nấc đầu chỉ lùi nhẹ, sau đó mới tua nhanh dần, để lỡ tay nhích lên không bị văng về đầu.
const ease = (t: number) => 0.3 * t + 0.7 * t * t * (3 - 2 * t);
const memory = new Map<string, Saved>();
const storageKey = (id: string) => `pin:${id}`;

// Quay lại trang hoặc tải lại: dùng đúng bố cục lúc rời đi để vị trí cuộn được khôi phục chính xác.
function restore(id: string): Saved | undefined {
  if (memory.has(id)) return memory.get(id);
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (!nav || nav.type === 'navigate') return;
  try {
    return JSON.parse(sessionStorage.getItem(storageKey(id)) ?? 'null') ?? undefined;
  } catch {
    return;
  }
}

// Lenis lướt thêm gần 2 giây sau lần lăn cuối; còn vài pixel thì coi như đã đứng yên.
// Khi trang tự trôi tới một đích (bấm menu), Lenis không báo khoảng cách còn lại nên phải xét cả vận tốc.
const gliding = () => {
  const l = getLenis();
  return l?.isScrolling === 'smooth' && (Math.abs(l.targetScroll - l.animatedScroll) > 3 || Math.abs(l.velocity) > 0.5);
};

function scrollNow(y: number) {
  const lenis = getLenis();
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(y, { immediate: true, force: true });
  } else window.scrollTo({ top: y, behavior: 'instant' });
}

export function rewindPin({ id, root, spacer, full, rewind, render }: Options) {
  let { a, b, s }: Saved = restore(id) ?? { a: 0, b: full, s: 0 };
  let timer = 0;
  let touching = false;
  let direction = 0;
  let stale = false; // chiều cao trang đã đổi, chờ đứng yên để đo lại các ScrollTrigger khác

  const measure = () => {
    const unit = spacer.offsetHeight / (a + b);
    return { y: -root.getBoundingClientRect().top, unit, A: a * unit, B: b * unit };
  };
  const progress = () => {
    const { y, A, B } = measure();
    if (y <= 0) return 0;
    if (y < A) return s * ease(y / A);
    return B < 1 ? 1 : Math.min(1, s + ((1 - s) * (y - A)) / B);
  };
  const apply = (next: Saved) => {
    ({ a, b, s } = next);
    spacer.style.height = `${(a + b) * 100}svh`;
    memory.set(id, next);
    try { sessionStorage.setItem(storageKey(id), JSON.stringify(next)); } catch { /* chế độ riêng tư */ }
  };

  apply({ a, b, s });
  const state = { p: progress() };
  let target = state.p;
  render(state.p);

  const update = (duration = 0.5) => {
    const p = progress();
    if (p === target || (Math.abs(p - target) < 0.002 && p > 0 && p < 1)) return;
    target = p;
    gsap.to(state, { p, duration, ease: 'power3.out', overwrite: true, onUpdate: () => render(state.p) });
  };

  /** Chia lại hai đoạn cuộn quanh vị trí hiện tại, giữ nguyên những gì đang thấy trên màn hình. */
  const balance = () => {
    const { y, unit, A, B } = measure();
    const p = progress();
    const next: Saved = {
      // Đang ở đoạn tua ngược thì giữ nguyên quãng còn lại, nếu không người dùng cuộn mãi không ra
      a: p === 0 ? 0 : y < A ? y / unit : Math.min(p * full, rewind),
      b: (1 - p) * full,
      s: p,
    };
    if (Math.abs(next.a - a) < 0.01 && Math.abs(next.b - b) < 0.01) return;
    const now = window.scrollY;
    let to = now;
    if (y > A + B) to = now + (next.a + next.b - a - b) * unit;
    else if (y > 0) to = now - y + next.a * unit;
    apply(next);
    if (Math.abs(to - now) > 0.5) scrollNow(to);
    stale = true;
  };
  const settle = () => {
    timer = 0;
    if (touching || gliding()) return arm();
    balance();
    if (stale) { stale = false; ScrollTrigger.refresh(); }
  };
  const arm = () => {
    clearTimeout(timer);
    timer = window.setTimeout(settle, REST_MS);
  };

  const onScroll = () => {
    update();
    // Chỉ bỏ qua đuôi lướt của Lenis; quán tính vuốt trên điện thoại vẫn phải chờ dừng hẳn
    const tail = getLenis()?.isScrolling === 'smooth' && !gliding();
    if (!timer || !tail) arm();
  };
  // Đổi chiều lăn chuột: chia lại ngay, trước khi Lenis xử lý lần lăn này
  const onWheel = (e: WheelEvent) => {
    const d = Math.sign(e.deltaY);
    if (!d || d === direction || e.ctrlKey) return;
    direction = d;
    balance();
  };
  const onTouch = (e: TouchEvent) => { touching = e.touches.length > 0; if (!touching) arm(); };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('wheel', onWheel, { capture: true, passive: true });
  window.addEventListener('touchstart', onTouch, { passive: true });
  window.addEventListener('touchend', onTouch, { passive: true });
  window.addEventListener('touchcancel', onTouch, { passive: true });
  arm();

  return {
    /** Nhảy thẳng tới một điểm của hiệu ứng, không bắt trang cuộn qua các điểm ở giữa. */
    jump(p: number) {
      const { y, A, B, unit } = measure();
      const top = window.scrollY - y;
      const pinned = y > -2 && y < A + B + 2; // vị trí cuộn có thể lệch dưới 1px
      apply({ a: Math.min(p * full, rewind), b: (1 - p) * full, s: p });
      if (pinned) { scrollNow(top + a * unit); update(1); } else { getLenis()?.resize(); scrollToY(top + a * unit); }
      arm();
    },
    kill() {
      clearTimeout(timer);
      gsap.killTweensOf(state);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('wheel', onWheel, { capture: true });
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('touchend', onTouch);
      window.removeEventListener('touchcancel', onTouch);
    },
  };
}
