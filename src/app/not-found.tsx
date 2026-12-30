import Link from 'next/link';
import { PageHead } from '@/components/PageHead';

export default function NotFound() {
  return (
    <PageHead title="Trang này không có ở đây">
      <p>Có thể đường dẫn đã đổi. Mẹ xem các concept hoặc quay về trang chủ nhé.</p>
      <p style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.75rem' }}>
        <Link href="/concept" className="btn btn-light">Xem concept</Link>
        <Link href="/" className="btn btn-ghost">Về trang chủ</Link>
      </p>
    </PageHead>
  );
}
