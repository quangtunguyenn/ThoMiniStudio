import type { Metadata, Viewport } from 'next';
import { Be_Vietnam_Pro, Viaoda_Libre } from 'next/font/google';
import { site } from '@/data/site';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingContacts } from '@/components/FloatingContacts';
import { SmoothScroll } from '@/components/SmoothScroll';
import './globals.css';

const viaoda = Viaoda_Libre({ weight: '400', subsets: ['vietnamese', 'latin'], variable: '--font-viaoda', display: 'swap' });
const bevn = Be_Vietnam_Pro({ weight: ['400', '500'], subsets: ['vietnamese', 'latin'], variable: '--font-bevn', display: 'swap' });

const title = 'Ảnh Bầu GenZ | Thỏ Mini Studio – Chụp ảnh bầu tại Tân Phú, TP.HCM';
const description =
  'Chụp ảnh bầu tại Tân Phú, TP.HCM từ 1.290.000đ. Có sẵn makeup an toàn cho bầu, trang phục và 19 concept. Ekip theo sát 1:1, 4,9★ trên Google Maps. Đặt lịch cùng Thỏ Mini Studio.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: '%s | Ảnh Bầu GenZ' },
  description,
  openGraph: { type: 'website', locale: 'vi_VN', siteName: 'Ảnh Bầu GenZ – Thỏ Mini Studio', title, description, images: [{ url: '/og.jpg', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
};
export const viewport: Viewport = { themeColor: '#93394c' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Thỏ Mini Studio - Chụp Ảnh Bầu GenZ',
  image: `${site.url}/og.jpg`,
  url: site.url,
  telephone: '+84707305816',
  priceRange: '1.290.000đ - 2.290.000đ',
  address: { '@type': 'PostalAddress', streetAddress: 'Số 1 Đường A, Phú Thạnh, Tân Phú', addressLocality: 'TP. Hồ Chí Minh', addressCountry: 'VN' },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '09:00', closes: '19:00' },
  sameAs: [site.links.facebook],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${viaoda.variable} ${bevn.variable}`}>
      <body>
        <a href="#noi-dung" className="skip">Đến nội dung chính</a>
        <SmoothScroll />
        <Header />
        <main id="noi-dung">{children}</main>
        <Footer />
        <FloatingContacts />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
