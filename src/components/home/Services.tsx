import Link from 'next/link';
import { services } from '@/data/site';
import { Photo } from '../Photo';
import s from './Services.module.css';

export function Services() {
  return (
    <section className={`${s.root} on-dark`} id="dich-vu">
      <div className={s.bowl}>
        <div className={s.head}>
          <h2 data-lines>Một buổi chụp, ba phần việc, một ekip</h2>
          <p>Mẹ không cần tự tìm thợ makeup hay thuê váy bầu. Tất cả đã nằm trong gói chụp tại studio.</p>
        </div>
      </div>
      <ul className={`wrap ${s.cards}`}>
        {services.map((v) => (
          <li key={v.id} className={s.card}>
            <Link href={`/dich-vu#${v.id}`}>
              <div className={s.arch}><Photo id={v.photo} alt="" sizes="(min-width: 900px) 28vw, 90vw" focus="50% 15%" /></div>
              <div className={s.body}>
                <h3>{v.title}</h3>
                <p>{v.short}</p>
              </div>
              <span className={s.more}>Tìm hiểu thêm</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
