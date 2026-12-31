'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { gsap, MOTION_OK, useGSAPLater } from '@/lib/gsap';
import { ring } from '@/lib/lotus';
import { packages, site, vnd } from '@/data/site';
import { Photo } from '../Photo';
import { Star } from '../icons';
import s from './Hero.module.css';

const rings = [
  { petals: ring(12, 210, 330, 92, 15), cls: s.r1 },
  { petals: ring(12, 330, 420, 128, 0), cls: s.r2 },
  { petals: ring(16, 560, 460, 132, 11), cls: s.r3 },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  useGSAPLater(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.5 };
      gsap.to(`.${s.spin}`, { rotation: 38, svgOrigin: '0 0', ease: 'none', scrollTrigger: st });
      gsap.to(`.${s.photo}`, { yPercent: 9, ease: 'none', scrollTrigger: st });
      gsap.to(`.${s.copy}`, { y: -70, ease: 'none', scrollTrigger: st });
    });
  }, { scope: root });

  return (
    <section ref={root} className={`${s.root} on-dark`}>
      <svg className={s.lotus} viewBox="-1050 -1050 2100 2100" aria-hidden="true">
        <g className={s.spin}>
          {rings.map(({ petals, cls }) => (
            <g key={cls} className={cls}>
              {petals.map((p, i) => (
                <g key={i}>
                  <path d={p.outline} pathLength={1} />
                  {p.veins.map((v) => <path key={v} d={v} pathLength={1} className={s.vein} />)}
                </g>
              ))}
            </g>
          ))}
        </g>
      </svg>
      <div className={s.photo}>
        <div className={s.frame}><Photo id="hero/scene" alt="Mẹ bầu mặc đầm trắng trễ vai, hai tay ôm bụng bầu đính đá lấp lánh, ảnh chụp tại Thỏ Mini Studio" sizes="(min-width: 900px) 177vh, 214vw" preload /></div>
      </div>
      <div className={`wrap ${s.inner}`}>
        <div className={s.copy}>
          <h1>
            <span className={s.line}><span>Bầu là lúc</span></span>
            <span className={s.line}><span style={{ '--d': '0.12s' } as React.CSSProperties}>mẹ nở hoa</span></span>
          </h1>
          <p className="lead rise" style={{ '--d': '0.45s' } as React.CSSProperties}>
            Thỏ Mini Studio chụp ảnh bầu tại Tân Phú, TP.HCM. Makeup, trang phục và bối cảnh đã có sẵn, mẹ chỉ cần mang theo em bé trong bụng.
          </p>
          <div className={`${s.actions} rise`} style={{ '--d': '0.6s' } as React.CSSProperties}>
            <Link href="/dat-lich" className="btn btn-light">Đặt lịch chụp</Link>
            <Link href="/concept" className="btn btn-ghost">Xem 19 concept</Link>
          </div>
        </div>
        <ul className={`${s.facts} rise`} style={{ '--d': '0.8s' } as React.CSSProperties}>
          <li><strong>{site.rating.score} <Star /></strong>{site.rating.count} đánh giá Google</li>
          <li><strong>1:1</strong>ekip theo sát mẹ</li>
          <li><strong>100%</strong>ảnh gốc gửi về mẹ</li>
          <li><strong>{vnd(packages[0].price)}</strong>trọn gói 1 concept</li>
        </ul>
      </div>
    </section>
  );
}
