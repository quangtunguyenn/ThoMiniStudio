'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { gsap, MOTION_OK, useGSAPLater } from '@/lib/gsap';
import { Photo } from '../Photo';
import s from './Family.module.css';

export function Family() {
  const root = useRef<HTMLElement>(null);
  useGSAPLater(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const st = { trigger: `.${s.stack}`, start: 'top 80%', end: 'center 45%', scrub: 0.7 };
      gsap.from(`.${s.strip}`, { xPercent: -78, rotation: 0, ease: 'power1.out', scrollTrigger: st });
      gsap.from(`.${s.card}`, { rotation: 0, ease: 'power1.out', scrollTrigger: st });
    });
  }, { scope: root });

  return (
    <section ref={root} className={`section ${s.root}`}>
      <div className={`wrap ${s.inner}`}>
        <div className={s.stack}>
          <div className={s.strip}>
            {['nha-1', 'nha-2', 'nha-3'].map((id, i) => (
              <div key={id}><Photo id={id} alt={['Ba ôm mẹ bầu từ phía sau', 'Ba, mẹ bầu và bé gái ngồi trên vai ba', 'Bé gái hôn mẹ bầu'][i]} sizes="220px" focus="50% 25%" /></div>
            ))}
          </div>
          <div className={s.card}>
            <Photo id="cap-doi" alt="Hai vợ chồng mặc đồ jeans ôm nhau, mẹ khoe bụng bầu" sizes="(min-width: 900px) 30vw, 66vw" focus="50% 20%" />
            <p className={`${s.mono} on-dark`} aria-hidden="true"><span>B</span><em>như</em><b>Bầu, Ba, Bé</b></p>
          </div>
        </div>
        <div className={s.text}>
          <h2 data-lines>Rủ cả nhà vào khung hình</h2>
          <p className="lead">Tấm ảnh gia đình đầu tiên của con là khi con còn nằm trong bụng mẹ. Ba đứng cạnh, anh chị áp tai nghe em, vậy là đủ một câu chuyện để kể lại sau này.</p>
          <ul>
            <li><strong>Combo 2 concept</strong> tặng sẵn một suất chụp cùng chồng.</li>
            <li><strong>Gói 1 concept</strong> thêm chồng, bé hoặc người thân: 200.000đ mỗi người.</li>
            <li><strong>Ba ngồi đợi</strong> đã có ghế massage tại studio.</li>
          </ul>
          <Link href="/dat-lich" className="btn btn-deep">Đặt lịch cho cả nhà</Link>
        </div>
      </div>
    </section>
  );
}
