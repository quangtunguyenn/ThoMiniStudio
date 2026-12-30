import Link from 'next/link';
import { Photo } from '../Photo';
import { Leaf } from '../icons';
import { PhotoRoom } from './PhotoRoom';
import s from './Welcome.module.css';

export function Welcome() {
  return (
    <section className={`section ${s.root}`}>
      <div className={`wrap ${s.intro}`}>
        <div className={s.left} data-drift="46"><div className={s.frame} data-curtain><Photo id="cam-tu-cau/1" alt="Mẹ bầu cài hoa, cầm cẩm tú cầu hồng" sizes="(min-width: 900px) 22vw, 44vw" focus="50% 10%" /></div></div>
        <div className={s.text}>
          <Leaf className={s.leaf} />
          <h2 data-lines>Mẹ chỉ việc xinh, phần còn lại để ekip lo</h2>
          <p className="lead">
            Từ lúc mẹ bước vào studio, ekip theo sát 1:1: chọn concept, trang điểm bằng mỹ phẩm an toàn cho bầu, tìm trang phục vừa với bụng, rồi chỉnh từng dáng tay, góc mặt. Mẹ xem ảnh ngay trong buổi chụp nên không phải hồi hộp chờ đợi.
          </p>
          <Link href="/dich-vu" className="btn btn-deep">Xem dịch vụ</Link>
        </div>
        <div className={s.right} data-drift="-46"><div className={s.frame} data-curtain><Photo id="tet-2027/3" alt="Mẹ bầu mặc áo dài gấm hồng bên hoa đào" sizes="(min-width: 900px) 20vw, 44vw" focus="50% 20%" /></div></div>
      </div>
      <PhotoRoom />
    </section>
  );
}
