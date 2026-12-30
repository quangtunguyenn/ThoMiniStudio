import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Gallery } from '@/components/Gallery';
import { Photo } from '@/components/Photo';
import { concepts, getConcept, groups, photosOf, photoUrl } from '@/data/concepts';
import { packages, vnd } from '@/data/site';
import s from './page.module.css';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => concepts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getConcept(slug);
  if (!c) return {};
  return {
    title: `Concept ${c.name}, chụp ảnh bầu`,
    description: `${c.text} Chụp tại Thỏ Mini Studio, Tân Phú, TP.HCM.`,
    alternates: { canonical: `/concept/${slug}` },
    openGraph: { title: `Concept ${c.name} | Ảnh Bầu GenZ`, description: c.text, images: [photoUrl(`${slug}/1`, 1080, 'webp')] },
  };
}

export default async function ConceptDetail({ params }: Props) {
  const { slug } = await params;
  const c = getConcept(slug);
  if (!c) notFound();
  const i = concepts.indexOf(c);
  const same = concepts.filter((x) => x !== c && x.group === c.group);
  const others = [...same, ...[...concepts.slice(i + 1), ...concepts.slice(0, i)].filter((x) => x.group !== c.group)].slice(0, 4);

  return (
    <>
      <header className={`${s.head} on-dark`} style={{ background: c.tone }}>
        <div className={`wrap ${s.inner}`}>
          <div className={s.copy}>
            <Link href="/concept" className="link">Tất cả concept</Link>
            <h1 className="rise">{c.name}</h1>
            <p className="lead rise" style={{ '--d': '0.15s' } as React.CSSProperties}>{c.text}</p>
            <dl>
              <div><dt>Có trong bộ này</dt><dd>{c.setting}</dd></div>
              <div><dt>Phong cách</dt><dd>{groups.find((g) => g.id === c.group)!.label}</dd></div>
              <div><dt>Giá</dt><dd>{vnd(packages[0].price)}, đã gồm makeup và trang phục</dd></div>
            </dl>
            <Link href={`/dat-lich?concept=${slug}`} className="btn btn-light">Đặt lịch concept này</Link>
          </div>
          <div className={s.cover}><Photo id={`${slug}/1`} alt={`Mẹ bầu trong concept ${c.name}`} sizes="(min-width: 900px) 40vw, 90vw" focus={c.focus} preload /></div>
        </div>
      </header>
      <section className={`wrap ${s.album}`} aria-label={`Album ${c.name}`}>
        <Gallery ids={photosOf(slug)} name={c.name} />
      </section>
      <section className={s.more}>
        <div className="wrap">
          <h2 data-lines>Mẹ xem thêm nhé</h2>
          <ul>
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/concept/${o.slug}`}>
                  <div className={s.thumb}><Photo id={`${o.slug}/1`} alt="" sizes="(min-width: 900px) 24vw, 48vw" focus={o.focus} /></div>
                  <h3>{o.name}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
