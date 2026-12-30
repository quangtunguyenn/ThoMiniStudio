'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { concepts } from '@/data/concepts';
import { packages, site, vnd, WEEKEND_FEE } from '@/data/site';
import { pickConcept } from '@/lib/pickedConcept';
import { Photo } from './Photo';
import { Arrow } from './icons';
import s from './BookingForm.module.css';

const empty = { name: '', phone: '', weeks: '', date: '', slot: 'Sáng', pack: packages[0].id as string, concept: '', note: '' };
type Form = typeof empty;
type Errors = Partial<Record<'name' | 'phone' | 'date', string>>;

const choices = [
  { slug: '', name: 'Nhờ studio tư vấn', photo: 'studio-ekip', focus: '60% 60%' },
  ...concepts.map((c) => ({ slug: c.slug, name: c.name, photo: `${c.slug}/1`, focus: c.focus })),
];

const PHONE = /^(?:0|\+?84)(?:3|5|7|8|9)\d{8}$/;
const parse = (iso: string) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => { const d = new Date(); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'); };
const isWeekend = (iso: string) => !!iso && [0, 6].includes(parse(iso).getDay());

function validate(f: Form): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = 'Mẹ cho studio xin tên để tiện xưng hô nhé.';
  if (!PHONE.test(f.phone.replace(/[\s.\-()]/g, ''))) e.phone = 'Số điện thoại cần đủ 10 số, ví dụ 0912 345 678.';
  if (f.date && f.date < today()) e.date = 'Ngày này đã qua, mẹ chọn giúp một ngày khác.';
  return e;
}

function compose(f: Form) {
  const pack = packages.find((p) => p.id === f.pack);
  const concept = concepts.find((c) => c.slug === f.concept);
  const date = f.date ? `${parse(f.date).toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' })}, buổi ${f.slot.toLowerCase()}` : 'Nhờ studio gợi ý ngày';
  return [
    'Chào Thỏ Mini Studio, mình muốn đặt lịch chụp ảnh bầu.',
    `Tên: ${f.name.trim()}`,
    `SĐT/Zalo: ${f.phone.trim()}`,
    f.weeks && `Tuần thai: ${f.weeks}`,
    `Ngày chụp: ${date}`,
    pack ? `Gói: ${pack.name} (${vnd(pack.price)})` : 'Gói: nhờ studio tư vấn',
    `Concept: ${concept?.name ?? 'nhờ studio tư vấn'}`,
    f.note.trim() && `Lời nhắn: ${f.note.trim()}`,
  ].filter(Boolean).join('\n');
}

export function BookingForm() {
  const id = useId();
  const [f, setF] = useState<Form>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [agree, setAgree] = useState(false);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [min, setMin] = useState<string>();
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);

  // Nhận sẵn gói/concept từ liên kết, ví dụ /dat-lich?concept=sen-hong
  useEffect(() => {
    setMin(today());
    const q = new URLSearchParams(window.location.search);
    const concept = concepts.find((c) => c.slug === q.get('concept'))?.slug;
    const pack = packages.find((p) => p.id === q.get('goi'))?.id;
    if (concept || pack) setF((v) => ({ ...v, ...(concept && { concept }), ...(pack && { pack }) }));
  }, []);

  useEffect(() => { if (message) result.current?.focus(); }, [message]);

  // Ảnh cạnh form đổi theo concept, và ô đang chọn luôn nằm trong tầm nhìn
  useEffect(() => {
    pickConcept(f.concept);
    const row = thumbs.current;
    const el = row?.querySelector<HTMLElement>('input:checked')?.parentElement;
    if (row && el) row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
  }, [f.concept]);
  useEffect(() => () => pickConcept(''), []);
  const slide = (d: number) => thumbs.current?.scrollBy({ left: d * thumbs.current.clientWidth * 0.8, behavior: 'smooth' });

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...f, [k]: e.target.value };
    setF(next);
    if (errors[k as keyof Errors]) setErrors(validate(next));
  };

  const copy = async (text: string) => {
    try { await navigator.clipboard.writeText(text); setCopied(true); } catch { setCopied(false); }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) return form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    const text = compose(f);
    await copy(text);
    setMessage(text);
  };

  if (message) {
    return (
      <div ref={result} tabIndex={-1} className={s.done} role="status">
        <h3>Còn một bước nữa, {f.name.trim()} ơi</h3>
        <p>{copied ? 'Phiếu đặt lịch đã được chép sẵn. Mẹ mở Zalo hoặc Messenger, dán vào khung chat rồi bấm gửi là studio nhận được.' : 'Mẹ chép phiếu đặt lịch bên dưới, mở Zalo hoặc Messenger rồi dán vào khung chat để gửi cho studio.'}</p>
        <pre>{message}</pre>
        <div className={s.actions}>
          <a className="btn btn-deep" href={site.links.zalo} target="_blank" rel="noopener noreferrer">Mở Zalo để gửi</a>
          <a className="btn btn-ghost" href={site.links.messenger} target="_blank" rel="noopener noreferrer">Gửi qua Messenger</a>
        </div>
        <div className={s.small}>
          <button type="button" className="link" onClick={() => copy(message)}>{copied ? 'Chép lại phiếu' : 'Chép phiếu'}</button>
          <button type="button" className="link" onClick={() => setMessage('')}>Sửa thông tin</button>
        </div>
      </div>
    );
  }

  const err = (k: keyof Errors) => (errors[k] ? <p className={s.error} id={`${id}-${k}-err`}>{errors[k]}</p> : null);
  const aria = (k: keyof Errors) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-err` : undefined });

  return (
    <div className={s.box}>
    <form ref={form} className={s.form} onSubmit={submit} noValidate>
      <div className={s.field}>
        <label htmlFor={`${id}-name`}>Tên của mẹ</label>
        <input id={`${id}-name`} name="name" autoComplete="name" value={f.name} onChange={set('name')} {...aria('name')} />
        {err('name')}
      </div>
      <div className={s.field}>
        <label htmlFor={`${id}-phone`}>Số điện thoại / Zalo</label>
        <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} {...aria('phone')} />
        {err('phone')}
      </div>
      <div className={s.field}>
        <label htmlFor={`${id}-date`}>Ngày muốn chụp</label>
        <input id={`${id}-date`} name="date" type="date" min={min} value={f.date} onChange={set('date')} {...aria('date')} />
        {err('date')}
        {isWeekend(f.date) && !errors.date && <p className={s.hint}>Cuối tuần phụ thu {vnd(WEEKEND_FEE)}.</p>}
      </div>
      <div className={s.field}>
        <label htmlFor={`${id}-weeks`}>Thai mấy tuần?</label>
        <select id={`${id}-weeks`} value={f.weeks} onChange={set('weeks')}>
          <option value="">Chọn tuần thai</option>
          {['Dưới 24 tuần', '24–28 tuần', '29–32 tuần', '33–36 tuần', 'Trên 36 tuần'].map((w) => <option key={w}>{w}</option>)}
        </select>
      </div>
      <fieldset className={`${s.field} ${s.slot}`}>
        <legend>Buổi</legend>
        <div className={s.pills}>
          {['Sáng', 'Chiều'].map((v) => (
            <label key={v}><input type="radio" name={`${id}-slot`} value={v} checked={f.slot === v} onChange={set('slot')} /><span>{v}</span></label>
          ))}
        </div>
      </fieldset>
      <fieldset className={`${s.field} ${s.full} ${s.concepts}`}>
        <legend>Concept mẹ thích</legend>
        <div className={s.arrows}>
          <button type="button" aria-label="Xem các concept trước" onClick={() => slide(-1)}><Arrow /></button>
          <button type="button" aria-label="Xem thêm concept" onClick={() => slide(1)}><Arrow /></button>
        </div>
        <div ref={thumbs} className={s.thumbs}>
          {choices.map((c) => (
            <label key={c.slug}>
              <input type="radio" name={`${id}-concept`} value={c.slug} checked={f.concept === c.slug} onChange={set('concept')} />
              <span className={s.thumb}><Photo id={c.photo} alt="" sizes="112px" focus={c.focus} /></span>
              <span>{c.name}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className={`${s.field} ${s.full}`}>
        <legend>Gói chụp</legend>
        <div className={s.pills}>
          {[...packages.map((p) => ({ id: p.id as string, label: `${p.name}, ${vnd(p.price)}` })), { id: 'tu-van', label: 'Cần tư vấn thêm' }].map((p) => (
            <label key={p.id}><input type="radio" name={`${id}-pack`} value={p.id} checked={f.pack === p.id} onChange={set('pack')} /><span>{p.label}</span></label>
          ))}
        </div>
      </fieldset>
      <div className={`${s.field} ${s.full}`}>
        <label htmlFor={`${id}-note`}>Lời nhắn cho ekip</label>
        <textarea id={`${id}-note`} rows={3} value={f.note} onChange={set('note')} placeholder="Da nhạy cảm, muốn chụp cùng chồng, số đo của mẹ…" />
      </div>
      <div className={`${s.terms} ${s.full}`}>
        <label><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} /><span>Tôi đã đọc và đồng ý với điều khoản và chính sách riêng tư</span></label>
        {/* Theo yêu cầu: chỉ để tượng trưng, chưa gắn hành động */}
        <button type="button">Điều khoản và chính sách riêng tư</button>
      </div>
      <button type="submit" className={`btn btn-deep ${s.full}`}>Gửi yêu cầu đặt lịch</button>
    </form>
    </div>
  );
}
