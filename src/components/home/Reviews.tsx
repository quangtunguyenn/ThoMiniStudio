import { reviews, site } from '@/data/site';
import { Arrow, Star } from '../icons';
import { ring } from '@/lib/lotus';
import s from './Reviews.module.css';

const petals = [...ring(12, 60, 150, 42), ...ring(12, 150, 190, 58, 15), ...ring(16, 260, 220, 66)];

export function Reviews() {
  return (
    <section className={`section ${s.root} on-dark`} id="danh-gia">
      <svg className={s.lotus} viewBox="-500 -500 1000 1000" aria-hidden="true">{petals.map((p, i) => <path key={i} d={p.outline} />)}</svg>
      <div className={`wrap ${s.inner}`}>
        <div className={s.score}>
          <h2 className={s.big}>{site.rating.score}<Star /></h2>
          <p>{site.rating.count} đánh giá trên Google Maps từ những gia đình đã chụp tại studio.</p>
          <a href={site.links.maps} target="_blank" rel="noopener noreferrer" className="link">Đọc tất cả trên Google <Arrow /></a>
        </div>
        <ul className={s.list}>
          {reviews.map((r) => (
            <li key={r.name}>
              <figure>
                <blockquote>“{r.text}”</blockquote>
                <figcaption>{r.name}<span aria-label="5 sao">{[0, 1, 2, 3, 4].map((n) => <Star key={n} />)}</span></figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
