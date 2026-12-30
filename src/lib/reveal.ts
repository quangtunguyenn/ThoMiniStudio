import { gsap, ScrollTrigger, SplitText } from './gsap';
import { later } from './later';

/** Các hiệu ứng khai báo bằng data-* trong markup. Gọi bên trong gsap context để tự dọn khi rời trang. */
export function reveal(context: gsap.Context) {
  const jobs: (() => void)[] = [];
  const each = (q: string, setup: (el: HTMLElement) => void | (() => void)) =>
    document.querySelectorAll<HTMLElement>(q).forEach((el) => jobs.push(later(() => context.add(() => setup(el)))));
  // Tiêu đề hiện theo từng dòng
  each('[data-lines]', (el) => {
    const split = SplitText.create(el, {
      type: 'lines', mask: 'lines', linesClass: 'ln', autoSplit: true,
      onSplit: (s) => gsap.from(s.lines, { yPercent: 115, duration: 1.1, ease: 'power4.out', stagger: 0.09, scrollTrigger: { trigger: el, start: 'top 86%', once: true } }),
    });
    return () => split.revert();
  });
  // Ảnh mở như kéo rèm
  each('[data-curtain]', (el) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 84%', once: true } });
    tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power3.inOut', clearProps: 'clipPath' });
    const img = el.querySelector('img');
    if (img) tl.from(img, { scale: 1.25, duration: 1.7, ease: 'power3.out', clearProps: 'transform' }, 0);
  });
  // Trôi nhẹ theo cuộn
  each('[data-drift]', (el) => {
    const d = Number(el.dataset.drift);
    gsap.fromTo(el, { y: d }, { y: -d, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
  });
  jobs.push(later(refreshSoon));
  return () => jobs.forEach((cancel) => cancel());
}

let timer = 0;
/** Đo lại vị trí các hiệu ứng một lần, sau khi những phần vừa hiện đã ổn định. */
export const refreshSoon = () => {
  clearTimeout(timer);
  timer = window.setTimeout(() => ScrollTrigger.refresh(), 350);
};
