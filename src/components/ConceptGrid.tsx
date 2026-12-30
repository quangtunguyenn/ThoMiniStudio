'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { concepts, groups, photosOf, type GroupId } from '@/data/concepts';
import { Flip } from 'gsap/Flip';
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { Photo } from './Photo';
import s from './ConceptGrid.module.css';

gsap.registerPlugin(Flip);

type Filter = GroupId | 'all';

export function ConceptGrid() {
  const root = useRef<HTMLDivElement>(null);
  const before = useRef<Flip.FlipState | null>(null);
  const [filter, setFilter] = useState<Filter>('all');

  const pick = (f: Filter) => {
    if (f === filter) return;
    if (window.matchMedia(MOTION_OK).matches) before.current = Flip.getState(gsap.utils.toArray(`.${s.card}`, root.current));
    setFilter(f);
  };

  useGSAP(() => {
    if (before.current) {
      Flip.from(before.current, {
        duration: 0.7, ease: 'power3.inOut', absolute: true, scale: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.5, delay: 0.2 }),
        onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.2 }),
        onComplete: () => ScrollTrigger.refresh(),
      });
      before.current = null;
    }
  }, { dependencies: [filter], scope: root });

  const show = (g: GroupId) => filter === 'all' || g === filter;
  const total = concepts.filter((c) => show(c.group)).length;

  return (
    <div ref={root} className="wrap">
      <div className={s.filters} role="group" aria-label="Lọc concept">
        {[{ id: 'all' as Filter, label: 'Tất cả' }, ...groups].map((g) => (
          <button key={g.id} aria-pressed={filter === g.id} onClick={() => pick(g.id)}>{g.label}</button>
        ))}
      </div>
      <p className="sr-only" role="status">Đang hiện {total} concept</p>
      <ul className={s.grid}>
        {concepts.map((c, i) => (
          <li key={c.slug} className={s.card} hidden={!show(c.group)}>
            <Link href={`/concept/${c.slug}`}>
              <div className={s.pic} style={{ background: c.tone }}>
                <Photo id={`${c.slug}/1`} alt={`Ảnh bầu concept ${c.name}`} sizes="(min-width: 1100px) 24vw, (min-width: 700px) 32vw, 48vw" focus={c.focus} preload={i < 2} />
              </div>
              <h2>{c.name}</h2>
              <p>{photosOf(c.slug).length} ảnh trong album</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
