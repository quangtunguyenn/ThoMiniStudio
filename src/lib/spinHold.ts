import { gsap } from './gsap';

/**
 * Nhấn giữ một vòng tròn rồi xoay theo ngón tay.
 *  - giữ yên một nhịp, hoặc kéo ngang: nắm được vòng, điểm đang chạm luôn nằm dưới ngón tay
 *  - vuốt dọc nhanh: trang vẫn cuộn như thường, không bị kẹt ở vòng tròn
 *  - thả tay: vòng trôi theo đà rồi dừng đúng một mục
 */
type Options = { box: HTMLElement; step: number; render: (angle: number) => void };
type Hold = { id: number; x: number; y: number; last: number; t: number; v: number; held: boolean; timer: number };

const HOLD_MS = 130;
const deg = gsap.utils.wrap(-180, 180);

export function spinHold({ box, step, render }: Options) {
  const state = { angle: 0 };
  let hold: Hold | null = null;
  let blockClick = false;

  const draw = () => render(state.angle);
  const glide = (angle: number, duration: number, ease = 'power3.out') => gsap.to(state, { angle, duration, ease, overwrite: true, onUpdate: draw });
  const polar = (e: PointerEvent) => {
    const r = box.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
    return { angle: (Math.atan2(y, x) * 180) / Math.PI, far: Math.hypot(x, y) / (r.width / 2) };
  };

  const grab = () => {
    if (!hold || hold.held) return;
    clearTimeout(hold.timer);
    hold.held = true;
    gsap.killTweensOf(state);
    box.dataset.held = '';
    box.setPointerCapture(hold.id);
  };
  const down = (e: PointerEvent) => {
    if (e.button || hold) return;
    const { angle, far } = polar(e);
    if (far > 1 || far < 0.2) return;
    hold = { id: e.pointerId, x: e.clientX, y: e.clientY, last: angle, t: e.timeStamp, v: 0, held: false, timer: window.setTimeout(grab, HOLD_MS) };
  };
  const move = (e: PointerEvent) => {
    if (!hold || e.pointerId !== hold.id) return;
    const dx = Math.abs(e.clientX - hold.x), dy = Math.abs(e.clientY - hold.y);
    if (!hold.held && (e.pointerType === 'mouse' ? dx + dy > 4 : dx > 6 && dx > dy)) grab();
    const { angle } = polar(e);
    const d = deg(angle - hold.last);
    hold.last = angle;
    if (!hold.held) return;
    if (dx + dy > 4) blockClick = true;
    const dt = Math.max(e.timeStamp - hold.t, 4) / 1000;
    hold.v = gsap.utils.clamp(-420, 420, hold.v * 0.6 + (d / dt) * 0.4);
    hold.t = e.timeStamp;
    state.angle += d;
    draw();
  };
  const up = (e: PointerEvent) => {
    if (!hold || e.pointerId !== hold.id) return;
    const { held, v, t, timer } = hold;
    clearTimeout(timer);
    hold = null;
    delete box.dataset.held;
    if (!held) return;
    // Giữ yên rồi mới thả thì không trôi thêm
    const drift = e.timeStamp - t > 90 ? 0 : v * 0.3;
    glide(Math.round((state.angle + drift) / step) * step, 0.6 + Math.min(Math.abs(drift) / 150, 0.6));
    setTimeout(() => { blockClick = false; }, 0);
  };
  // Đã nắm vòng thì trang không được cuộn theo ngón tay
  const touchMove = (e: TouchEvent) => { if (hold?.held && e.cancelable) e.preventDefault(); };
  const click = (e: MouseEvent) => { if (blockClick) { e.preventDefault(); e.stopPropagation(); } };
  const menu = (e: Event) => { if (hold) e.preventDefault(); };

  box.addEventListener('pointerdown', down);
  box.addEventListener('pointermove', move);
  box.addEventListener('pointerup', up);
  box.addEventListener('pointercancel', up);
  box.addEventListener('touchmove', touchMove, { passive: false });
  box.addEventListener('click', click, true);
  box.addEventListener('contextmenu', menu);
  draw();

  return {
    /** Xoay tới mục thứ i theo đường ngắn nhất. */
    to(i: number) {
      const goal = -i * step;
      glide(state.angle + deg(goal - state.angle), 0.9);
    },
    intro(from: number) {
      if (hold || state.angle) return;
      state.angle = from;
      glide(0, 1.6);
    },
    kill() {
      clearTimeout(hold?.timer);
      gsap.killTweensOf(state);
      delete box.dataset.held;
      box.removeEventListener('pointerdown', down);
      box.removeEventListener('pointermove', move);
      box.removeEventListener('pointerup', up);
      box.removeEventListener('pointercancel', up);
      box.removeEventListener('touchmove', touchMove);
      box.removeEventListener('click', click, true);
      box.removeEventListener('contextmenu', menu);
    },
  };
}
