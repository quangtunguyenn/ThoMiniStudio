import logoWhite from '@/assets/logo-white.webp';
import Link from 'next/link';
import { nav, site } from '@/data/site';
import { LazyMap } from './LazyMap';
import s from './Footer.module.css';

export function Footer() {
  return (
    <footer className={`${s.root} on-dark`}>
      <div className={`wrap ${s.top}`}>
        <div className={s.visit}>
          <h2 data-lines>Ghé Thỏ Mini Studio</h2>
          <dl>
            <div><dt>Địa chỉ</dt><dd>{site.address}</dd></div>
            <div><dt>Giờ mở cửa</dt><dd>{site.hours}</dd></div>
            <div><dt>Điện thoại / Zalo</dt><dd><a href={site.links.phone}>{site.phoneDisplay}</a></dd></div>
          </dl>
          <a href={site.links.maps} target="_blank" rel="noopener noreferrer" className="btn btn-light">Chỉ đường trên Google Maps</a>
        </div>
        <LazyMap className={s.map} title="Bản đồ đến Thỏ Mini Studio"
          src={`https://maps.google.com/maps?q=Th%E1%BB%8F+Mini+studio&ll=${site.geo.lat},${site.geo.lng}&z=16&hl=vi&output=embed`} />
      </div>
      <div className={`wrap ${s.bottom}`}>
        <Link href="/" className={s.logo} aria-label="Về trang chủ"><img src={logoWhite.src} alt="Ảnh Bầu GenZ" width={logoWhite.width} height={logoWhite.height} loading="lazy" /></Link>
        <nav aria-label="Menu cuối trang">
          {nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          <Link href="/dat-lich">Đặt lịch</Link>
          <a href={site.links.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
        </nav>
        <p>© {new Date().getFullYear()} Thỏ Mini Studio – Chụp Ảnh Bầu GenZ</p>
      </div>
    </footer>
  );
}
