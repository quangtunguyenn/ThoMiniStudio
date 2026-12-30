import type { Metadata } from 'next';
import { BookingForm } from '@/components/BookingForm';
import { PageHead } from '@/components/PageHead';
import { ConceptPhoto } from '@/components/ConceptPhoto';
import { DEPOSIT, extras, site, vnd } from '@/data/site';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Đặt lịch chụp ảnh bầu',
  description: 'Đặt lịch chụp ảnh bầu tại Thỏ Mini Studio, số 1 Đường A, Phú Thạnh, Tân Phú, TP.HCM. Tư vấn concept miễn phí qua Zalo 0707 305 816.',
  alternates: { canonical: '/dat-lich' },
};

export default function BookingPage() {
  return (
    <>
      <PageHead title="Đặt lịch chụp">Điền phiếu bên dưới rồi gửi qua Zalo hoặc Messenger. Studio tư vấn miễn phí và xác nhận lịch trống với mẹ.</PageHead>
      <section className={`section ${s.root}`}>
        <div className={`wrap ${s.inner}`}>
          <BookingForm />
          <aside className={s.side}>
            <div className={s.pic}><ConceptPhoto id="studio-chup" alt="Hậu trường một buổi chụp tại Thỏ Mini Studio" sizes="(min-width: 1000px) 30vw, 90vw" focus="50% 60%" /></div>
            <dl>
              <div><dt>Giữ lịch</dt><dd>Cọc {vnd(DEPOSIT)}</dd></div>
              {extras.map((e) => <div key={e.label}><dt>{e.label}</dt><dd>{e.price}</dd></div>)}
              <div><dt>Giờ mở cửa</dt><dd>{site.hours}</dd></div>
              <div><dt>Địa chỉ</dt><dd>{site.address}</dd></div>
            </dl>
          </aside>
        </div>
      </section>
    </>
  );
}
