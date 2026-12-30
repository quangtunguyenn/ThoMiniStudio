'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { gsap, useGSAP } from '@/lib/gsap';
import { rewindPin } from '@/lib/rewindPin';
import { getConcept } from '@/data/concepts';
import { Photo } from '../Photo';
import { Arrow } from '../icons';
import s from './TetGate.module.css';

const panels = [
  { slug: 'son-duong-hoa-diem', wide: 'son-duong-hoa-diem/5', tall: 'son-duong-hoa-diem/3', side: false, from: [-6, 24], fromTall: 26 },
  { slug: 'huyen-duong-tien-tu', wide: 'huyen-duong-tien-tu/5', tall: 'huyen-duong-tien-tu/2', side: false, from: [13, 14], fromTall: 38 },
  { slug: 'mat-lenh-dinh-mui', wide: 'mat-lenh-dinh-mui/2', tall: 'mat-lenh-dinh-mui/1', side: true, from: [-20, 20], fromTall: 26 },
];

const FULL = 4.6; // số màn hình cuộn để mở hết ba cổng

export function TetGate() {
  const root = useRef<HTMLElement>(null);
  const spacer = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    let tl: gsap.core.Timeline | undefined;
    let progress = 0;
    const mm = gsap.matchMedia();
    mm.add({ all: 'all', wide: '(min-width: 900px)' }, (ctx) => {
      const { wide } = ctx.conditions as { wide: boolean };
      // Khuôn cổng: --t mép trên, --x hai mép bên, --r độ cong. Dùng biến riêng cho từng cạnh vì
      // trình duyệt rút gọn chuỗi inset() khiến GSAP ghép nhầm số giữa các cạnh.
      const x = wide ? '35%' : '15%';
      // Đỉnh cổng luôn cách dòng chữ phía trên một khoảng vừa phải, dù màn hình cao hay thấp
      const title = root.current!.querySelector<HTMLElement>(`.${s.title}`)!;
      const below = ((title.offsetTop + title.offsetHeight + (wide ? 36 : 44)) / title.parentElement!.offsetHeight) * 100;
      const arch = { '--t': `${Math.max(wide ? 24 : 38, below).toFixed(1)}%`, '--x': x, '--r': '50vw' };
      const shut = { '--t': '100%', '--x': x, '--r': '50vw' };
      const open = { '--t': '0%', '--x': '0%', '--r': '0vw' };
      const els = gsap.utils.toArray<HTMLElement>(`.${s.panel}`);
      const pics = els.map((el) => el.querySelector(`.${s.pic}`)!);
      const texts = els.map((el) => el.querySelector(`.${s.text}`)!);
      const line = gsap.timeline({ paused: true, defaults: { ease: 'none', immediateRender: false } });
      const now = { immediateRender: true };

      els.forEach((el, i) => {
        const widen = i ? 0.85 : 1;
        if (i === 0) {
          line.fromTo(el, arch, { ...open, duration: widen, ease: 'power2.inOut', ...now }, 0.15);
          line.fromTo(`.${s.title}`, { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -30, duration: 0.35 }, 0.2);
        } else {
          // Chữ của concept trước rút đi và ảnh trước tối lại, rồi cổng mới mới dâng lên
          line.fromTo(texts[i - 1], { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -40, duration: 0.28, ease: 'power1.in' }, '+=0.35');
          line.fromTo(el, shut, { ...arch, duration: 0.55, ease: 'power2.out', ...now }, '-=0.1');
          line.fromTo(pics[i - 1], { opacity: 1 }, { opacity: 0.4, duration: 0.55 }, '<');
          line.fromTo(el, arch, { ...open, duration: widen, ease: 'power2.inOut' });
        }
        const [fx, fy] = wide ? panels[i].from : [0, panels[i].fromTall];
        line.fromTo(pics[i], { xPercent: fx, yPercent: fy }, { xPercent: 0, yPercent: 0, duration: widen, ease: 'power2.inOut', ...now }, '<');
        line.fromTo(texts[i], { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out', ...now }, '-=0.2');
      });
      line.to({}, { duration: 0.35 });
      tl = line.progress(progress);
    });
    const pin = rewindPin({
      id: 'tet', root: root.current!, spacer: spacer.current!, full: FULL, rewind: 0.85,
      render: (p) => { progress = p; tl?.progress(p); },
    });
    // Giải mã sẵn ảnh khi sắp cuộn tới, tránh khựng ở lần mở cổng đầu tiên
    const ahead = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      ahead.disconnect();
      root.current?.querySelectorAll('img').forEach((img) => { if (img.offsetParent) { img.loading = 'eager'; img.decode().catch(() => {}); } });
    }, { rootMargin: '150% 0px' });
    ahead.observe(root.current!);
    return () => { ahead.disconnect(); pin.kill(); };
  }, { scope: root });

  return (
    <section ref={root} className={s.root} aria-labelledby="tet-title">
      <div className={s.stage}>
        <div className={s.title}>
          <h2 id="tet-title"><span>Tết này đón</span> <span>em bé tuổi Mùi</span></h2>
          <p>Ba concept linh vật cho năm Đinh Mùi 2027</p>
        </div>
        {panels.map(({ slug, wide, tall, side }) => {
          const c = getConcept(slug)!;
          return (
            <article key={slug} className={`${s.panel} on-dark`} style={{ background: side ? '#2b323f' : c.tone }}>
              <div className={`${s.pic} ${side ? s.side : ''}`}>
                <div className={s.wide}><Photo id={wide} alt={`Mẹ bầu và linh vật dê, concept ${c.name}`} sizes={side ? '55vw' : '100vw'} focus={side ? '50% 10%' : '50% 40%'} /></div>
                <div className={s.tall}><Photo id={tall} alt={`Mẹ bầu và linh vật dê, concept ${c.name}`} sizes="100vw" focus="50% 20%" /></div>
              </div>
              <div className={`wrap ${s.text}`}>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
                <Link href={`/concept/${slug}`} className="btn btn-light">Xem album <Arrow /></Link>
              </div>
            </article>
          );
        })}
      </div>
      <div ref={spacer} aria-hidden="true" style={{ height: `${FULL * 100}svh` }} />
    </section>
  );
}
