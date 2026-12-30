'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { rewindPin } from '@/lib/rewindPin';
import { spinHold } from '@/lib/spinHold';
import { getConcept, photo, photoUrl } from '@/data/concepts';
import { Arrow } from '../icons';
import s from './Wheel.module.css';

// fy: vị trí khuôn mặt theo chiều dọc để cắt ảnh trong múi
const picks: { id: string; fy: number }[] = [
  { id: 'sen-hong/3', fy: 0.1 }, { id: 'happy-farm/1', fy: 0.1 }, { id: 'canh-buom/1', fy: 0.1 }, { id: 'denim-ca-tinh/1', fy: 0.15 },
  { id: 'tet-2027/1', fy: 0.75 }, { id: 'dem-hoa/1', fy: 0.4 }, { id: 'gui-con-yeu/4', fy: 0 }, { id: 'quy-co-hoa-hong/1', fy: 0 },
  { id: 'khuc-sen/4', fy: 0 }, { id: 'nang-dao/1', fy: 0 },
];
const items = picks.map((p) => ({ ...p, c: getConcept(p.id.split('/')[0])! }));
const N = items.length;
const STEP = 360 / N;
const FULL = N * 0.42; // số màn hình cuộn để đi hết các concept

const R1 = 100, R0 = 55, HALF = STEP / 2 - 0.75;
const pt = (r: number, deg: number) => `${(r * Math.cos((deg * Math.PI) / 180)).toFixed(3)} ${(r * Math.sin((deg * Math.PI) / 180)).toFixed(3)}`;
const SECTOR = `M${pt(R0, -HALF)} L${pt(R1, -HALF)} A${R1} ${R1} 0 0 1 ${pt(R1, HALF)} L${pt(R0, HALF)} A${R0} ${R0} 0 0 0 ${pt(R0, -HALF)}Z`;
const BOX = { x: 50, y: -32, w: 51, h: 64 };

export function Wheel() {
  const root = useRef<HTMLElement>(null);
  const wheel = useRef<HTMLDivElement>(null);
  const spacer = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const goTo = useRef<(i: number) => void>(() => {});
  const [active, setActive] = useState(0);
  // Ảnh trong SVG không có tải lười, nên chỉ gắn đường dẫn khi section sắp vào màn hình
  const [ext, setExt] = useState<'avif' | 'webp' | null>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      // Ảnh đầu trang đã tải bằng định dạng nào thì máy này đọc được định dạng đó
      setExt(document.querySelector<HTMLImageElement>('main img')?.currentSrc.endsWith('.avif') ? 'avif' : 'webp');
    }, { rootMargin: '100% 0px' });
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    // Máy tính: vòng xoay theo cuộn trang
    mm.add('(min-width: 900px)', () => {
      const ease = gsap.parseEase('power2.inOut');
      const render = (p: number) => {
        const raw = p * (N - 1);
        const k = Math.min(Math.floor(raw), N - 2);
        // dừng lại một nhịp ở mỗi concept rồi mới xoay tiếp
        const t = ease(gsap.utils.clamp(0, 1, (raw - k - 0.2) / 0.6));
        gsap.set(wheel.current, { rotation: -(k + t) * STEP });
        setActive(Math.round(k + t));
      };
      const pin = rewindPin({ id: 'wheel', root: root.current!, spacer: spacer.current!, full: FULL, rewind: 0.6, render });
      goTo.current = (i) => pin.jump(i / (N - 1));
      return () => pin.kill();
    });
    // Di động: không ghim trang, nhấn giữ vòng tròn rồi xoay
    mm.add('(max-width: 899px)', () => {
      const spin = spinHold({
        box: box.current!, step: STEP,
        render: (angle) => {
          gsap.set(wheel.current, { rotation: angle });
          setActive(gsap.utils.wrap(0, N, Math.round(-angle / STEP)));
        },
      });
      goTo.current = spin.to;
      // Tự xoay một đoạn khi vừa cuộn tới để mẹ biết vòng này xoay được
      ScrollTrigger.create({ trigger: root.current, start: 'top 55%', once: true, onEnter: () => spin.intro(STEP * 2) });
      return () => spin.kill();
    });
  }, { scope: root });

  const go = (i: number) => goTo.current((i + N) % N);

  return (
    <section ref={root} className={s.root} aria-labelledby="wheel-title">
      <div className={s.stage}>
        <h2 id="wheel-title" className={s.title}>Mẹ hợp concept nào?</h2>
        <div ref={box} className={s.wheelBox}>
          <div ref={wheel} className={s.wheel}>
            <svg viewBox="-100 -100 200 200" aria-hidden="true">
              <defs>
                <clipPath id="sector"><path d={SECTOR} /></clipPath>
                <path id="wheel-arc" d="M-49.500 0A49.500 49.500 0 0 1 49.500 0A49.500 49.500 0 0 1 -49.500 0" />
              </defs>
              {items.map(({ id, fy, c }, i) => {
                const p = photo(id);
                const h = (BOX.w * p.h) / p.w;
                return (
                  <g key={id} transform={`rotate(${i * STEP})`} onClick={() => go(i)} className={s.sector} data-active={i === active}>
                    <g clipPath="url(#sector)">
                      <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} fill={c.tone} />
                      <image href={ext ? photoUrl(id, 640, ext) : undefined} x={BOX.x} y={BOX.y - Math.max(0, h - BOX.h) * fy} width={BOX.w} height={Math.max(h, BOX.h)} preserveAspectRatio="xMidYMid slice" />
                    </g>
                  </g>
                );
              })}
              <text className={s.arc} textLength={305} lengthAdjust="spacing">
                <textPath href="#wheel-arc">THỎ MINI STUDIO ✦ ẢNH BẦU GENZ ✦ TÂN PHÚ, TP.HCM ✦ CONCEPT ĐA DẠNG ✦</textPath>
              </text>
            </svg>
          </div>
        </div>
        <div className={s.hint}>
          <p>Nhấn giữ<br />và xoay</p>
          <button type="button" aria-label="Concept trước" onClick={() => go(active - 1)}><Arrow /></button>
          <button type="button" aria-label="Concept tiếp theo" onClick={() => go(active + 1)}><Arrow /></button>
        </div>
        <div className={s.center} aria-live="off">
          {items.map(({ id, c }, i) => (
            <div key={id} className={s.card} data-active={i === active}>
              <h3>{c.name}</h3>
              <p>{c.text}</p>
              <Link href={`/concept/${c.slug}`} className="link">Xem album <Arrow /></Link>
            </div>
          ))}
        </div>
        <ol className={s.index}>
          {items.map(({ id, c }, i) => (
            <li key={id}><button onClick={() => go(i)} aria-pressed={i === active}>{c.name}</button></li>
          ))}
          <li><Link href="/concept" className="link">Tất cả 19 concept</Link></li>
        </ol>
      </div>
      <div ref={spacer} className={s.spacer} aria-hidden="true" style={{ height: `${FULL * 100}svh` }} />
    </section>
  );
}
