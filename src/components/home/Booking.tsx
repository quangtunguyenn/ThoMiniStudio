import { ConceptPhoto } from '../ConceptPhoto';
import { BookingForm } from '../BookingForm';
import { DEPOSIT, vnd } from '@/data/site';
import s from './Booking.module.css';

export function Booking() {
  return (
    <section className={s.root} id="dat-lich">
      <div className={s.pic} data-curtain><ConceptPhoto id="nang-dao/1" alt="Mẹ bầu mặc váy trắng ôm bó cẩm tú cầu, mỉm cười" sizes="(min-width: 1000px) 42vw, 100vw" focus="50% 20%" /></div>
      <div className={s.form}>
        <h2 data-lines>Giữ một ngày cho mẹ và bé</h2>
        <p className="lead">Tư vấn miễn phí. Chốt được concept và ngày chụp, mẹ cọc {vnd(DEPOSIT)} để giữ lịch.</p>
        <BookingForm />
      </div>
    </section>
  );
}
