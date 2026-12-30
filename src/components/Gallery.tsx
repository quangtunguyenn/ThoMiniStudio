'use client';
import { useEffect, useRef, useState } from 'react';
import { photo } from '@/data/concepts';
import { getLenis } from './SmoothScroll';
import { Photo } from './Photo';
import { Arrow } from './icons';
import s from './Gallery.module.css';

/** Chia ảnh thành các hàng 2–4 tấm để album luôn kín, không hở ô trống. */
function toRows(n: number): number[] {
  if (n <= 4) return [n];
  if (n === 5) return [3, 2];
  return [n % 4 === 0 ? 4 : 3, ...toRows(n - (n % 4 === 0 ? 4 : 3))];
}

export function Gallery({ ids, name }: { ids: string[]; name: string }) {
  const photos = ids.map((id) => ({ id, ...photo(id) }));
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const [at, setAt] = useState<number | null>(null);
  const n = photos.length;
  const move = (d: number) => setAt((i) => (i === null ? i : (i + d + n) % n));

  useEffect(() => {
    const el = dialog.current!;
    if (at !== null && !el.open) { el.showModal(); getLenis()?.stop(); document.documentElement.style.overflow = 'hidden'; }
  }, [at]);
  const closed = () => { setAt(null); getLenis()?.start(); document.documentElement.style.overflow = ''; };
  useEffect(() => () => { document.documentElement.style.overflow = ''; }, []);

  const cur = at === null ? null : photos[at];
  let start = 0;
  const rows = toRows(n).map((len) => { const r = photos.slice(start, start + len).map((p, k) => ({ p, i: start + k })); start += len; return r; });
  const oddTall = photos.filter((p) => p.w <= p.h).length % 2 === 1;
  return (
    <>
      <div className={s.grid}>
        {rows.map((row) => <div key={row[0].i} className={s.row}>{row.map(({ p, i }) => (
          <div key={p.id} className={`${s.cell} ${p.w > p.h || (i === 0 && oddTall) ? s.span : ''}`} style={{ '--r': p.w / p.h } as React.CSSProperties}>
            <button onClick={() => setAt(i)} aria-label={`Phóng to ảnh ${i + 1} của ${n}, concept ${name}`}>
              <Photo id={p.id} fill={false} alt={`Ảnh bầu concept ${name}, ảnh ${i + 1}`} sizes="(min-width: 1000px) 32vw, 48vw" />
            </button>
          </div>
        ))}</div>)}
      </div>
      <dialog ref={dialog} className={`${s.box} on-dark`} aria-label={`Album ${name}`} onClose={closed}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); }}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) move(d < 0 ? 1 : -1); }}
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        {cur && (
          <>
            <Photo key={cur.id} id={cur.id} fill={false} alt={`Ảnh bầu concept ${name}, ảnh ${at! + 1}`} sizes={`min(100vw, ${Math.round((100 * cur.w) / cur.h)}vh)`} className={s.full} />
            <p className={s.count}>{name}, {at! + 1}/{n}</p>
            <button className={s.prev} onClick={() => move(-1)} aria-label="Ảnh trước"><Arrow /></button>
            <button className={s.next} onClick={() => move(1)} aria-label="Ảnh sau"><Arrow /></button>
            <button className={s.close} onClick={() => dialog.current?.close()}>Đóng</button>
          </>
        )}
      </dialog>
    </>
  );
}
