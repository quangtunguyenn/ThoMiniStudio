'use client';
import { getConcept } from '@/data/concepts';
import { usePickedConcept } from '@/lib/pickedConcept';
import { Photo } from './Photo';
import s from './ConceptPhoto.module.css';

type Props = { id: string; alt: string; sizes: string; focus?: string };

/** Ảnh cạnh form: đổi theo concept mẹ vừa chọn. */
export function ConceptPhoto(props: Props) {
  const c = getConcept(usePickedConcept());
  return (
    <>
      <Photo {...props} />
      {c && (
        <div key={c.slug} className={s.picked}>
          <Photo id={`${c.slug}/1`} alt={`Ảnh bầu concept ${c.name}`} sizes={props.sizes} focus={c.focus} />
          <p>{c.name}</p>
        </div>
      )}
    </>
  );
}
