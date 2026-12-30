'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { concepts } from '@/data/concepts';
import { gsap, MOTION_OK, ScrollTrigger, useGSAPLater } from '@/lib/gsap';
import { Photo } from '../Photo';
import { Arrow } from '../icons';
import s from './PhotoRoom.module.css';

const N = concepts.length;
const STEP = 360 / N;
const FIRST = 5;
// Nhảy cách 7 để các concept cùng tông màu không đứng cạnh nhau
const walls = concepts.map((_, i) => concepts[(FIRST + i * 7) % N]);
const wrap = gsap.utils.wrap(-180, 180);
// Thứ tự tải ảnh: từ giữa ra hai bên, tới các ảnh sau lưng người xem
const rank = walls.map((_, i) => Math.min(i, N - i));

/** Phòng tranh tròn: người xem đứng ở giữa, ảnh bìa của mọi concept treo quanh tường. */
export function PhotoRoom() {
  const root = useRef<HTMLDivElement>(null);
  const turn = useRef<(d: number) => void>(() => {});
  const [front, setFront] = useState(0);
  const [reach, setReach] = useState(-1);
  useEffect(() => {
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setReach(3);
      timer = window.setInterval(() => setReach((r) => { if (r >= N / 2) clearInterval(timer); return r + 1; }), 220);
    }, { rootMargin: '60% 0px' });
    io.observe(root.current!);
    return () => { io.disconnect(); clearInterval(timer); };
  }, []);

  useGSAPLater((_, contextSafe) => {
    gsap.matchMedia().add({ all: MOTION_OK, wide: '(min-width: 900px)', narrow: '(max-width: 899px)' }, (ctx) => {
      const el = root.current!;
      const stage = el.querySelector<HTMLElement>(`.${s.stage}`)!;
      const ring = el.querySelector<HTMLElement>(`.${s.ring}`)!;
      const panels = gsap.utils.toArray<HTMLElement>(`.${s.panel}`, el);
      const limit = ctx.conditions!.wide ? 60 : 34; // góc nhìn thấy được; ngoài góc này thì ẩn cho nhẹ
      let angle = 0, speed = 0, y = window.scrollY, hover = false, last = -1;
      let drag: { id: number; x: number; at: (clientX: number) => number; from: number; t: number; moved: boolean } | null = null;
      let glide: gsap.core.Tween | null = null;
      const state = { angle: 0 };

      const draw = () => {
        ring.style.setProperty('--a', `${angle}deg`);
        panels.forEach((p, i) => { p.style.visibility = Math.abs(wrap(i * STEP + angle)) < limit ? '' : 'hidden'; });
        const f = gsap.utils.wrap(0, N, Math.round(-angle / STEP));
        if (f !== last) { last = f; setFront(f); }
      };
      const tick = (_t: number, delta: number) => {
        const dt = Math.min(delta, 34) / 1000;
        const dy = window.scrollY - y;
        y += dy;
        if (drag || glide?.isActive()) { if (glide?.isActive()) angle = state.angle; return draw(); }
        // Bước nhảy lớn là do bấm menu hoặc bù vị trí cuộn, không phải người dùng cuộn
        if (Math.abs(dy) < 250) speed -= gsap.utils.clamp(-40, 40, dy) * 0.055;
        speed *= Math.exp(-2.4 * dt);
        angle += (speed - (hover ? 0 : 2.2)) * dt;
        draw();
      };
      const st = ScrollTrigger.create({
        trigger: el, start: 'top bottom', end: 'bottom top',
        onToggle: (t) => { y = window.scrollY; gsap.ticker[t.isActive ? 'add' : 'remove'](tick); },
      });
      if (st.isActive) gsap.ticker.add(tick);
      draw();

      turn.current = contextSafe!((d: number) => {
        speed = 0;
        state.angle = angle;
        const base = glide?.isActive() ? (glide.vars.angle as number) : angle;
        glide = gsap.to(state, { angle: (Math.round(base / STEP) - d) * STEP, duration: 0.9, ease: 'power3.out', overwrite: true });
      });

      // Nắm kéo: đổi vị trí con trỏ ra góc trên bức tường cong, nên điểm đang nắm luôn nằm đúng dưới tay.
      // Vuốt dọc trên điện thoại vẫn cuộn trang bình thường.
      const wallAngle = () => {
        const box = stage.getBoundingClientRect();
        const m = new DOMMatrix(getComputedStyle(panels[0]).transform);
        const r = Math.hypot(m.m41, m.m43);
        const depth = parseFloat(getComputedStyle(stage).perspective);
        return (clientX: number) => {
          const x = gsap.utils.clamp(-box.width / 2, box.width / 2, clientX - box.left - box.width / 2);
          return ((Math.atan2(x, depth) - Math.asin((x * (r - depth)) / (r * Math.hypot(depth, x)))) * 180) / Math.PI;
        };
      };
      const down = (e: PointerEvent) => {
        if (e.button) return;
        glide?.kill(); speed = 0;
        const at = wallAngle();
        drag = { id: e.pointerId, x: e.clientX, at, from: angle - at(e.clientX), t: e.timeStamp, moved: false };
        if (e.pointerType === 'mouse') stage.dataset.press = '';
      };
      const move = (e: PointerEvent) => {
        if (e.pointerType === 'mouse') place(e);
        if (!drag || e.pointerId !== drag.id) return;
        if (!drag.moved && Math.abs(e.clientX - drag.x) > 5) { drag.moved = true; stage.setPointerCapture(e.pointerId); }
        if (!drag.moved) return;
        const next = drag.from + drag.at(e.clientX);
        const dt = Math.max(e.timeStamp - drag.t, 4) / 1000;
        speed = gsap.utils.clamp(-110, 110, speed * 0.7 + ((next - angle) / dt) * 0.3);
        drag.t = e.timeStamp;
        angle = next;
      };
      const up = (e?: Event) => {
        // Giữ yên rồi mới thả thì dừng tại chỗ; đang kéo mà thả thì trôi tiếp theo đà
        if (drag && (!drag.moved || (e && e.timeStamp - drag.t > 90))) speed = 0;
        drag = null; delete stage.dataset.press;
      };
      // Vòng tròn báo "kéo được" đi theo con trỏ
      const hand = el.querySelector<HTMLElement>(`.${s.hand}`)!;
      const hx = gsap.quickTo(hand, 'x', { duration: 0.35, ease: 'power3' }), hy = gsap.quickTo(hand, 'y', { duration: 0.35, ease: 'power3' });
      const place = (e: PointerEvent, jump = false) => {
        const box = stage.getBoundingClientRect();
        const x = e.clientX - box.left, y = e.clientY - box.top;
        if (jump) { hx(x, x); hy(y, y); } else { hx(x); hy(y); }
      };
      let blocked = false;
      const release = (e: Event) => { blocked = !!drag?.moved; up(e); setTimeout(() => { blocked = false; }, 0); };
      const click = (e: MouseEvent) => { if (blocked) { e.preventDefault(); e.stopPropagation(); } };
      const enter = (e: PointerEvent) => { if (e.pointerType === 'mouse') { hover = true; place(e, true); stage.dataset.near = ''; } };
      const leave = () => { hover = false; delete stage.dataset.near; };
      const noDrag = (e: Event) => e.preventDefault();
      const events: [string, EventListener, boolean?][] = [
        ['pointerdown', down as EventListener], ['pointermove', move as EventListener], ['pointerup', release], ['pointercancel', up],
        ['click', click as EventListener, true], ['pointerenter', enter as EventListener], ['pointerleave', leave], ['dragstart', noDrag],
      ];
      events.forEach(([n, f, c]) => stage.addEventListener(n, f, c));

      // Ảnh hiện từ giữa ra hai bên trong lúc căn phòng xoay chậm dần
      const visible = panels.map((p, i) => ({ p, d: Math.abs(wrap(i * STEP)) })).filter((v) => v.d < limit + STEP).sort((a, b) => a.d - b.d).map((v) => v.p.firstElementChild!);
      gsap.from(visible, {
        yPercent: 14, autoAlpha: 0, duration: 1.1, ease: 'power3.out', stagger: 0.09, clearProps: 'all',
        scrollTrigger: { trigger: el, start: 'top 75%', once: true, onEnter: () => { speed = -46; } },
      });
      return () => { gsap.ticker.remove(tick); events.forEach(([n, f, c]) => stage.removeEventListener(n, f, c)); };
    });
  }, { scope: root });

  const c = walls[front];
  return (
    <div ref={root} className={s.root}>
      <div className={s.stage}>
        <ul className={s.ring}>
          {walls.map((w, i) => (
            <li key={w.slug} className={s.panel} style={{ '--i': `${i * STEP}deg` } as React.CSSProperties}>
              <Link href={`/concept/${w.slug}`} draggable={false} style={{ background: w.tone }}>
                {rank[i] <= reach && <Photo id={`${w.slug}/1`} alt={`Ảnh bầu concept ${w.name}`} sizes="(min-width: 900px) 27vw, 56vw" focus={w.focus} />}
                <span className={s.name}>{w.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <span className={s.hand} aria-hidden="true"><i><Arrow /><Arrow /></i></span>
      </div>
      <div className={s.bar}>
        <button type="button" aria-label="Concept trước" onClick={() => turn.current(-1)}><Arrow /></button>
        <Link key={c.slug} href={`/concept/${c.slug}`} className={s.now}>{c.name}</Link>
        <button type="button" aria-label="Concept tiếp theo" onClick={() => turn.current(1)}><Arrow /></button>
      </div>
    </div>
  );
}
