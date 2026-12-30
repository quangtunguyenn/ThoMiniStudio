import Link from 'next/link';
import { extras, packages, vnd } from '@/data/site';
import { Photo } from '../Photo';
import s from './Pricing.module.css';

export function Pricing() {
  return (
    <section className={`section ${s.root}`} id="bang-gia">
      <div className="wrap">
        <div className={s.head}>
          <h2 data-lines>Giá báo trước, không phát sinh bất ngờ</h2>
          <p className="lead">Hai gói chụp tại studio, đã gồm makeup, trang phục và phụ kiện. Các khoản cộng thêm được ghi rõ bên dưới.</p>
        </div>
        <div className={s.grid}>
          <div className={s.pic} data-curtain><Photo id="ly-trang/1" alt="Mẹ bầu mặc đầm ren hoa ngồi bên hoa ly, concept Ly Trắng" sizes="(min-width: 1000px) 28vw, 100vw" focus="50% 30%" /></div>
          {packages.map((p, i) => (
            <article key={p.id} className={`${s.pack} ${i === 1 ? `${s.deep} on-dark` : ''}`}>
              <h3>{p.name}</h3>
              <p className={s.price}>{vnd(p.price)}</p>
              <p className={s.note}>{p.note}</p>
              <ul>{p.items.map((t) => <li key={t}>{t}</li>)}</ul>
              <Link href={`/dat-lich?goi=${p.id}`} className={`btn ${i === 1 ? 'btn-light' : 'btn-deep'}`}>Chọn gói này</Link>
            </article>
          ))}
        </div>
        <dl className={s.extras}>
          {extras.map((e) => <div key={e.label}><dt>{e.label}</dt><dd>{e.price}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
