import { ring } from '@/lib/lotus';
import s from './PageHead.module.css';

const petals = [...ring(12, 70, 170, 46), ...ring(12, 170, 210, 62, 15), ...ring(16, 290, 230, 68)];

export function PageHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className={`${s.root} on-dark`}>
      <svg className={s.lotus} viewBox="-520 -520 1040 1040" aria-hidden="true">{petals.map((p, i) => <path key={i} d={p.outline} />)}</svg>
      <div className={`wrap ${s.inner}`}>
        <h1 className="slide">{title}</h1>
        {children && <div className={`${s.sub} slide`}>{children}</div>}
      </div>
    </header>
  );
}
