import type { Metadata } from 'next';
import { ConceptGrid } from '@/components/ConceptGrid';
import { PageHead } from '@/components/PageHead';
import { concepts } from '@/data/concepts';

export const metadata: Metadata = {
  title: `${concepts.length} concept chụp ảnh bầu`,
  description: 'Xem album concept chụp ảnh bầu của Thỏ Mini Studio: Sen Hồng, Tết 2027, linh vật Đinh Mùi, Happy Farm, Cánh Bướm, Giáng sinh và nhiều bối cảnh khác tại Tân Phú, TP.HCM.',
  alternates: { canonical: '/concept' },
};

export default function ConceptPage() {
  return (
    <>
      <PageHead title={`${concepts.length} concept, mẹ ưng bộ nào?`}>Ảnh thật từ những buổi chụp tại studio. Mẹ chọn bộ mình thích, ekip lo trang phục, makeup và bối cảnh theo đúng concept.</PageHead>
      <section style={{ paddingBlock: 'clamp(2.5rem, 5vw, 4.5rem) var(--section)' }}><ConceptGrid /></section>
    </>
  );
}
