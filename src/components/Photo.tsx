import { preload as preloadImage } from 'react-dom';
import { photo, photoSet, photoUrl } from '@/data/concepts';

type Props = {
  id: string; alt: string; sizes: string; focus?: string; className?: string;
  /** Ảnh ở đầu trang: tải ngay với độ ưu tiên cao. */
  preload?: boolean;
  /** true: phủ kín khung cha. false: giữ đúng tỉ lệ ảnh. */
  fill?: boolean;
};

/** Ảnh studio đã nén sẵn: AVIF, máy cũ dùng WebP. Nền ba màu của chính ảnh hiện trong lúc chờ. */
export function Photo({ id, alt, sizes, focus, className, preload, fill = true }: Props) {
  const p = photo(id);
  if (preload) preloadImage(photoUrl(id, 1080), { as: 'image', type: 'image/avif', imageSrcSet: photoSet(id, 'avif'), imageSizes: sizes, fetchPriority: 'high' });
  return (
    <picture style={{ display: 'contents' }}>
      <source type="image/avif" srcSet={photoSet(id, 'avif')} sizes={sizes} />
      <img
        loading={preload ? 'eager' : 'lazy'} fetchPriority={preload ? 'high' : undefined} decoding="async"
        width={p.w} height={p.h} alt={alt} className={className} sizes={sizes} srcSet={photoSet(id, 'webp')} src={photoUrl(id, 640, 'webp')}
        style={{
          backgroundImage: `linear-gradient(${p.tone})`,
          ...(fill && { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: focus }),
        }}
      />
    </picture>
  );
}
