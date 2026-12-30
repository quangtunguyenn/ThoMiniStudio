import { Photo } from '../Photo';
import { faqs, site } from '@/data/site';
import s from './Faq.module.css';

export function Faq() {
  return (
    <section className={`section ${s.root}`}>
      <div className={`wrap ${s.inner}`}>
        <div className={s.head}>
          <h2 data-lines>Mẹ hay hỏi</h2>
          <p className="lead">Chưa thấy câu của mẹ? Nhắn Zalo <a className="link" href={site.links.zalo} target="_blank" rel="noopener noreferrer">{site.phoneDisplay}</a>, studio trả lời trong giờ mở cửa.</p>
          <div className={s.pic} data-curtain><Photo id="ly-trang/1" alt="Mẹ bầu mặc váy ren trắng ngồi giữa hoa ly hồng" sizes="(min-width: 1000px) 32vw, 90vw" focus="60% 30%" /></div>
        </div>
        <div className={s.list}>
          {faqs.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0}>
              <summary>{f.q}<span aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
