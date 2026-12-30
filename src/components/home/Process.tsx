'use client';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { gsap, MOTION_OK, ScrollTrigger, useGSAPLater } from '@/lib/gsap';
import { ring } from '@/lib/lotus';
import { steps } from '@/data/site';
import { Photo } from '../Photo';
import s from './Process.module.css';

const halo = ring(16, 420, 300, 84, 11.25);

/**
 * Nở theo cuộn nhưng chỉ đi tới: phần đã nở giữ nguyên khi cuộn lên, không khép lại trước mắt người đọc.
 * Chỉ trở về nụ khi cả khối đã ra khỏi mép dưới màn hình.
 */
function grow(tl: gsap.core.Timeline, trigger: Element, start: string, end: string) {
  let reached = 0;
  tl.pause(0);
  const follow = (st: ScrollTrigger) => {
    if (st.progress <= reached) return;
    reached = st.progress;
    gsap.to(tl, { progress: reached, duration: 0.35 + (reached - tl.progress()) * 1.1, ease: 'sine.out', overwrite: true });
  };
  ScrollTrigger.create({ trigger, start, end, onUpdate: follow, onRefresh: follow });
  ScrollTrigger.create({ trigger, start: 'top bottom', onLeaveBack: () => { reached = 0; gsap.killTweensOf(tl); tl.progress(0); } });
}

/** Bốn bước là bốn cánh của một bông hoa, nở dần theo cuộn. Trên điện thoại là bốn chiếc lá trên một thân cây. */
export function Process() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const flower = useRef<gsap.core.Timeline | null>(null);

  // Chỉ nhận khi chuột thật sự di chuyển: lúc cuộn, trình duyệt cũng báo "chuột vào" dù tay đứng yên, làm các cánh nhấp nháy
  const hover = (e: PointerEvent<HTMLOListElement>) => {
    if (e.pointerType !== 'mouse' || !(e.movementX || e.movementY) || (flower.current?.progress() ?? 0) < 0.98) return;
    const li = (e.target as Element).closest('li');
    if (li) setActive([...e.currentTarget.children].indexOf(li));
  };
  useEffect(() => {
    if (active === null) return;
    const clear = () => setActive(null);
    window.addEventListener('scroll', clear, { once: true, passive: true });
    return () => window.removeEventListener('scroll', clear);
  }, [active]);

  useGSAPLater(() => {
    const block = root.current!.querySelector(`.${s.flower}`)!;
    const mm = gsap.matchMedia();
    const bloom = (li: Element, i: number, wide: boolean) => {
      const left = i % 2 === 0;
      const tl = gsap.timeline();
      tl.from(li.querySelector(`.${s.petal}`), { scale: 0, rotation: left ? -70 : 70, transformOrigin: wide ? `${left ? 100 : 0}% ${i < 2 ? 100 : 0}%` : `${left ? 100 : 0}% 100%`, duration: 1, ease: 'power2.out' })
        .from(li.querySelector('img'), { scale: 1.5, duration: 1.1, ease: 'power2.out' }, 0)
        .from(li.querySelector(`.${s.text}`), { autoAlpha: 0, x: left === wide ? 50 : -50, duration: 0.6, ease: 'power2.out' }, 0.35);
      return tl;
    };
    mm.add(`${MOTION_OK} and (min-width: 1000px)`, () => {
      const tl = gsap.timeline();
      gsap.utils.toArray<HTMLElement>(`.${s.step}`).forEach((li, i) => tl.add(bloom(li, i, true), i * 0.42));
      tl.from(`.${s.core}`, { scale: 0, duration: 0.6, ease: 'back.out(1.6)' }, 0);
      grow(tl, block, 'top 82%', 'top 12%');
      flower.current = tl;
      gsap.fromTo(`.${s.halo} g`, { rotation: -30 }, { rotation: 30, svgOrigin: '0 0', ease: 'none', scrollTrigger: { trigger: `.${s.flower}`, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    });
    mm.add(`${MOTION_OK} and (max-width: 999px)`, () => {
      grow(gsap.timeline().from(`.${s.stem}`, { scaleY: 0, transformOrigin: '50% 0', ease: 'none' }), block, 'top 75%', 'bottom 75%');
      gsap.utils.toArray<HTMLElement>(`.${s.step}`).forEach((li, i) => grow(bloom(li, i, false), li, 'top 88%', 'top 45%'));
    });
  }, { scope: root });

  return (
    <section ref={root} className={s.root} id="quy-trinh">
      <div className={`wrap ${s.head}`}>
        <h2 data-lines>Buổi chụp diễn ra thế nào?</h2>
        <p className="lead">Mẹ bầu cần biết trước mọi thứ để yên tâm. Đây là toàn bộ hành trình, từ tin nhắn đầu tiên đến lúc nhận ảnh.</p>
      </div>
      <div className={`wrap ${s.flower}`}>
        <svg className={s.halo} viewBox="-800 -800 1600 1600" aria-hidden="true"><g>{halo.map((p) => <path key={p.outline} d={p.outline} />)}</g></svg>
        <span className={s.stem} aria-hidden="true" />
        <ol className={s.steps} data-active={active !== null || undefined} onPointerMove={hover} onPointerLeave={() => setActive(null)}>
          {steps.map((st, i) => (
            <li key={st.title} className={s.step} data-on={active === i || undefined}>
              <div className={s.pic}><div className={s.petal}><div className={s.shape}><Photo id={st.photo} alt={st.alt} sizes="(min-width: 1000px) 27vw, 50vw" focus={st.focus} /></div></div></div>
              <div className={s.text}>
                <span className={s.num} aria-hidden="true">{i + 1}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <svg className={s.core} viewBox="-50 -50 100 100" aria-hidden="true">
          <circle r="49" />
          {[12, 22, 32].map((r, k) => Array.from({ length: 8 + k * 6 }, (_, i) => {
            const a = (i / (8 + k * 6)) * Math.PI * 2 + k;
            return <circle key={`${r}-${i}`} className={s.dot} cx={(Math.cos(a) * r).toFixed(2)} cy={(Math.sin(a) * r).toFixed(2)} r={2.6 - k * 0.45} />;
          }))}
        </svg>
      </div>
    </section>
  );
}
