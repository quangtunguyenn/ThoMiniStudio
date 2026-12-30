import { site } from '@/data/site';
import { FacebookIcon, MessengerIcon, PhoneIcon, ZaloIcon } from './icons';
import s from './FloatingContacts.module.css';

const items = [
  { href: site.links.phone, label: `Gọi ${site.phoneDisplay}`, Icon: PhoneIcon },
  { href: site.links.zalo, label: 'Nhắn Zalo', Icon: ZaloIcon },
  { href: site.links.messenger, label: 'Nhắn Messenger', Icon: MessengerIcon },
  { href: site.links.facebook, label: 'Xem Facebook', Icon: FacebookIcon },
];

export function FloatingContacts() {
  return (
    <nav className={s.root} aria-label="Liên hệ nhanh">
      {items.map(({ href, label, Icon }) => (
        <a key={label} href={href} className={s.item} aria-label={label} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>
          <Icon className={s.icon} />
          <span className={s.tip} aria-hidden="true">{label}</span>
        </a>
      ))}
    </nav>
  );
}
