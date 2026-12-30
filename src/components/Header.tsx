'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import logoRose from '@/assets/logo-rose.webp';
import logoWhite from '@/assets/logo-white.webp';
import { concepts } from '@/data/concepts';
import { nav, packages, site, steps, vnd } from '@/data/site';
import { getLenis } from './SmoothScroll';
import { FacebookIcon, MessengerIcon, ZaloIcon } from './icons';
import s from './Header.module.css';

// Ghi chú ngắn bên phải từng mục trong menu di động
const notes: Record<(typeof nav)[number]['href'], string> = {
  '/concept': `${concepts.length} bối cảnh`,
  '/dich-vu': 'tư vấn, makeup, chụp',
  '/#bang-gia': `từ ${vnd(packages[0].price)}`,
  '/#quy-trinh': `${steps.length} bước`,
  '/#danh-gia': `${site.rating.score}/5 trên Google`,
};
const chats = [
  { href: site.links.zalo, label: 'Nhắn Zalo', Icon: ZaloIcon },
  { href: site.links.messenger, label: 'Nhắn Messenger', Icon: MessengerIcon },
  { href: site.links.facebook, label: 'Xem Facebook', Icon: FacebookIcon },
];

export function Header() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 60);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    getLenis()?.stop();
    document.documentElement.style.overflow = 'hidden';
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    };
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener('keydown', key);
    wide.addEventListener('change', onWide);
    return () => {
      getLenis()?.start();
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', key);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  const light = !solid || open;
  return (
    <header data-menu={open} className={`${s.root} ${solid && !open ? s.solid : ''} ${light ? 'on-dark' : ''}`}>
      <div className={s.bar}>
        <Link href="/" className={s.logo} aria-label="Ảnh Bầu GenZ, về trang chủ" onClick={() => setOpen(false)}>
          <img src={logoWhite.src} alt="" width={logoWhite.width} height={logoWhite.height} hidden={!light} />
          <img src={logoRose.src} alt="" width={logoRose.width} height={logoRose.height} hidden={light} fetchPriority="low" />
        </Link>
        <nav className={s.nav} aria-label="Menu chính">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={s.navLink} aria-current={pathname === n.href ? 'page' : undefined}>{n.label}</Link>
          ))}
        </nav>
        <div className={s.end}>
          <a href={site.links.phone} className={s.phone}>{site.phoneDisplay}</a>
          <Link href="/dat-lich" className={`btn ${light ? 'btn-light' : 'btn-deep'} ${s.cta}`}>Đặt lịch</Link>
          <button ref={toggle} className={s.burger} aria-expanded={open} aria-controls="menu-di-dong" aria-label={open ? 'Đóng menu' : 'Mở menu'} onClick={() => setOpen((o) => !o)}>
            <span /><span />
          </button>
        </div>
      </div>
      <div id="menu-di-dong" className={s.sheet} data-open={open} inert={!open} data-lenis-prevent>
        <nav aria-label="Menu di động">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname === n.href ? 'page' : undefined} onClick={() => setOpen(false)}>
              {n.label}<small>{notes[n.href]}</small>
            </Link>
          ))}
        </nav>
        <div className={s.sheetFoot}>
          <Link href="/dat-lich" className="btn btn-light" onClick={() => setOpen(false)}>Đặt lịch chụp</Link>
          <a href={site.links.phone} className="btn btn-ghost" aria-label={`Gọi ${site.phoneDisplay}`}>{site.phoneDisplay}</a>
          <div className={s.where}>
            <p>{site.address}<br />{site.hours}</p>
            {chats.map(({ href, label, Icon }) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon /></a>)}
          </div>
        </div>
      </div>
    </header>
  );
}
