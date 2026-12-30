import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHead } from '@/components/PageHead';
import { Photo } from '@/components/Photo';
import { Faq } from '@/components/home/Faq';
import { Pricing } from '@/components/home/Pricing';
import { services } from '@/data/site';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Dịch vụ chụp ảnh bầu trọn gói',
  description: 'Tư vấn concept, makeup an toàn cho mẹ bầu, trang phục gần như không giới hạn size và chụp ảnh bầu tại studio Tân Phú, TP.HCM. Trọn gói từ 1.290.000đ.',
  alternates: { canonical: '/dich-vu' },
};

const seconds = ['sen-hong/3', 'cam-tu-cau/3', 'studio-chup'];
const alts = [
  ['Mẹ bầu đùa với cánh bướm', 'Mẹ bầu nâng đoá sen trắng'],
  ['Mẹ bầu cài lan trắng, tóc tết', 'Mẹ bầu bên bình cẩm tú cầu'],
  ['Mẹ bầu mặc áo dài hồng bên hoa đào', 'Hậu trường chụp tại Thỏ Mini Studio'],
];

export default function ServicesPage() {
  return (
    <>
      <PageHead title="Mẹ đến tay không, về có ảnh xinh">Tư vấn, makeup, trang phục và chụp ảnh nằm trong một gói, làm tại một studio, bởi một ekip.</PageHead>
      <div className={s.list}>
        {services.map((v, i) => (
          <section key={v.id} id={v.id} className={`wrap ${s.row}`}>
            <div className={s.pics}>
              <div className={s.a} data-curtain><Photo id={v.photo} alt={alts[i][0]} sizes="(min-width: 900px) 34vw, 70vw" focus="50% 15%" /></div>
              <div className={s.b} data-drift="34"><Photo id={seconds[i]} alt={alts[i][1]} sizes="(min-width: 900px) 18vw, 40vw" focus="50% 30%" /></div>
            </div>
            <div className={s.text}>
              <h2 data-lines>{v.title}</h2>
              <p className="lead">{v.long}</p>
              <ul>{v.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <Link href="/dat-lich" className="btn btn-deep">Đặt lịch tư vấn</Link>
            </div>
          </section>
        ))}
      </div>
      <div className={s.price}><Pricing /></div>
      <Faq />
    </>
  );
}
