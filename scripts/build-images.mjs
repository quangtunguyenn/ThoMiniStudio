// Nén ảnh gốc của studio -> public/img (AVIF + WebP, nhiều bề rộng) + src/data/photos.json
// Tên file có mã băm nội dung: ảnh không đổi thì bỏ qua, ảnh đổi thì có tên mới nên trình duyệt được phép lưu vĩnh viễn.
// Chạy: npm run images   (cần thư mục "Tư liệu-..." ở gốc dự án)
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { createHash } from 'node:crypto';
import { widths } from '../src/lib/widths.ts';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'public/img');
const AVIF = { quality: 50, effort: 4, chromaSubsampling: '4:2:0' };
const WEBP = { quality: 76, effort: 5 };
os.setPriority(os.constants.priority.PRIORITY_BELOW_NORMAL); // nhường CPU cho việc khác
const nfc = (s) => s.normalize('NFC');
const isMaterial = (d) => d.isDirectory() && nfc(d.name).startsWith('Tư liệu');

async function findSource() {
  const outer = (await fs.readdir(ROOT, { withFileTypes: true })).find(isMaterial);
  if (!outer) throw new Error('Không tìm thấy thư mục "Tư liệu..."');
  const p = path.join(ROOT, outer.name);
  const inner = (await fs.readdir(p, { withFileTypes: true })).find(isMaterial);
  return inner ? path.join(p, inner.name) : p;
}

const SRC = await findSource();
const files = (await fs.readdir(SRC)).filter((f) => /\.jpe?g$/i.test(f)).sort();
const byId = (id) => {
  const f = files.find((n) => n.slice(4, 12) === String(id));
  if (!f) throw new Error('Thiếu ảnh ' + id);
  return path.join(SRC, f);
};

// Ảnh đầu tiên của mỗi concept là ảnh bìa.
const concepts = {
  'sen-hong': [60165444, 60165432, 60165438, 60165456, 60165426],
  'tet-2027': [62642322, 62642298, 62642304, 62642328, 62642334, 62642340],
  'huyen-duong-tien-tu': [60763350, 60763380, 60763362, 60763386, 60763368],
  'son-duong-hoa-diem': [61117308, 61117320, 61117332, 61117344, 61117338],
  'mat-lenh-dinh-mui': [60945882, 60945912, 60945894, 60945888, 60945918],
  'canh-buom': [59565576, 59565558, 59565564, 59565570, 59565582, 59565588, 59565594, 59565600],
  'cam-tu-cau': [61142136, 61142436, 61142190, 61142388, 61142484, 61142238],
  'happy-farm': [60427728, 60427704, 60427710, 60427716, 60427722],
  'khuc-sen': [61325394, 61325232, 61325286, 61325340, 61325442, 61325538, 61325592, 61325490],
  'gui-con-yeu': [61478580, 61478532, 61478628, 61478724, 61478778, 61478844, 61478670],
  'dem-hoa': [61492116, 61492056, 61492176, 61492224, 61492278, 61492332],
  'ly-trang': [62011524, 62011380, 62011428, 62011476],
  'nang-dao': [63156312, 63156258, 63156360, 63156408],
  'denim-ca-tinh': [63492714, 63492768, 63492828, 63492882, 63492930, 63492990, 63493056],
  'quy-co-hoa-hong': [63514206, 63514152, 63514266, 63514320],
  'loa-ken': [59715300, 59715252, 59715348],
  'giang-sinh-do': [59727108, 59726880, 59726922, 59726970, 59727060],
  'giang-sinh-trang': [59962152, 59962134, 59962200, 59962212, 59962224, 59962236],
  'giang-sinh-an-lanh': [60113730, 60113724, 60113736, 60113754],
};

// Ảnh lẻ và các ô cắt từ ảnh ghép album.
const extras = {
  'studio-ekip': { id: 61116828 },
  'studio-chup': { id: 61301352 },
  'cap-doi': { id: 64204596, box: [0, 0, 1148, 2048] },
  'cap-doi-gau': { id: 64206642, box: [724, 1008, 598, 900] },
  'me-bau-trang': { id: 64206642, box: [96, 78, 586, 892] },
  'nha-1': { id: 64204902, box: [46, 40, 300, 458] },
  'nha-2': { id: 64204902, box: [390, 40, 300, 458] },
  'nha-3': { id: 64204902, box: [738, 556, 300, 450] },
};

const photos = {};
const keep = new Set();
let made = 0;
/** Tạo mọi kích cỡ của một ảnh, chỉ nén những file chưa có. */
async function emit(key, img) {
  const { data, info } = await img.toColourspace('srgb').removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const raw = { raw: { width: info.width, height: info.height, channels: 3 } };
  const hash = createHash('sha1').update(data).update(JSON.stringify([AVIF, WEBP])).digest('hex').slice(0, 8);
  const name = key.replaceAll('/', '-');
  for (const ext of ['avif', 'webp']) for (const w of widths(info.width, ext)) {
    const file = `${name}-${hash}-${w}.${ext}`;
    keep.add(file);
    const to = path.join(OUT, file);
    if (await fs.stat(to).catch(() => null)) continue;
    const s = sharp(data, raw).resize({ width: w });
    await fs.writeFile(to, await (ext === 'avif' ? s.avif(AVIF) : s.webp(WEBP)).toBuffer());
    made++;
  }
  // Ba màu trên, giữa, dưới làm nền chờ: nhẹ hơn nhiều so với ảnh mờ nhúng
  const c = await sharp(await sharp(data, raw).resize(1, 3, { fit: 'fill' }).png().toBuffer()).removeAlpha().raw().toBuffer();
  photos[key] = { w: info.width, h: info.height, hash, tone: [0, 3, 6].map((i) => '#' + c.subarray(i, i + 3).toString('hex')) };
}
const jobs = [];
const add = (key, id, box) =>
  jobs.push(async () => {
    let img = sharp(byId(id)).rotate();
    if (box) img = img.extract({ left: box[0], top: box[1], width: box[2], height: box[3] });
    await emit(key, img.resize({ width: 2048, height: 1900, fit: 'inside', withoutEnlargement: true }));
  });

for (const [slug, ids] of Object.entries(concepts)) ids.forEach((id, i) => add(`${slug}/${i + 1}`, id));
for (const [key, { id, box }] of Object.entries(extras)) add(key, id, box);

// Hero: phông sen nối dài sang hai bên (soi gương rồi làm mờ như phông xa), để thu nhỏ ảnh cho thấy trọn dáng mẹ mà không hở nền.
// Phông không người: nối màu nền hai bên chỗ mẹ ngồi theo từng hàng, để phần soi gương không lặp lại hình mẹ.
async function emptyBackdrop(src, mask, w, h) {
  const W = Math.round(w / 4), H = Math.round(h / 4);
  const px = await sharp(src).resize(W, H).raw().toBuffer();
  const person = await sharp(mask).resize(W, H).blur(5).extractChannel(0).raw().toBuffer();
  for (let y = 0; y < H; y++) {
    const row = y * W;
    let first = -1, last = -1;
    for (let x = 0; x < W; x++) if (person[row + x] > 8) { if (first < 0) first = x; last = x; }
    if (first < 0) continue;
    const l = Math.max(0, first - 1), r = Math.min(W - 1, last + 1);
    for (let x = first; x <= last; x++) for (let c = 0; c < 3; c++) {
      const t = (x - l) / (r - l);
      px[(row + x) * 3 + c] = px[(row + l) * 3 + c] * (1 - t) + px[(row + r) * 3 + c] * t;
    }
  }
  return sharp(px, { raw: { width: W, height: H, channels: 3 } }).blur(3).resize(w, h).png().toBuffer();
}
jobs.push(async () => {
  const src = await sharp(byId(60165444)).rotate().toColourspace('srgb').removeAlpha().png().toBuffer();
  const { width: w, height: h } = await sharp(src).metadata();
  const side = 1080;
  const mask = await sharp(path.join(ROOT, 'scripts/hero-mask.png')).extractChannel(0).toBuffer();
  const wide = await sharp(await emptyBackdrop(src, mask, w, h)).extend({ left: side, right: side, extendWith: 'mirror' }).png().toBuffer();
  const feather = Buffer.from(`<svg width="${w}" height="${h}"><linearGradient id="g"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".12" stop-color="#fff"/><stop offset=".88" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
  const centre = await sharp(src).ensureAlpha().composite([{ input: feather, blend: 'dest-in' }]).png().toBuffer();
  const scene = await sharp(await sharp(wide).blur(16).png().toBuffer()).composite([{ input: centre, left: side, top: 0 }]).png().toBuffer();
  await emit('hero/scene', sharp(scene));
});

// 3 luồng song song để không chiếm hết CPU.
await fs.mkdir(OUT, { recursive: true });
const queue = [...jobs];
await Promise.all(Array.from({ length: 3 }, async () => { while (queue.length) await queue.shift()(); }));
for (const f of await fs.readdir(OUT)) if (!keep.has(f)) await fs.rm(path.join(OUT, f)); // thư mục này chỉ chứa file do script tạo
const sorted = Object.entries(photos).sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }));
await fs.writeFile(path.join(ROOT, 'src/data/photos.json'), '{\n' + sorted.map(([k, v]) => `"${k}":${JSON.stringify(v)}`).join(',\n') + '\n}\n');

// Logo: cắt sát, bản màu gốc và bản trắng, đủ nét trên màn hình điện thoại.
const logo = await sharp(path.join(ROOT, 'Logo-Photoroom.png')).trim({ threshold: 8 }).png().toBuffer();
const { width, height } = await sharp(logo).metadata();
const saveLogo = async (img, name) => sharp(await img.png().toBuffer()).resize(330).webp({ quality: 78, alphaQuality: 80, effort: 6 }).toFile(path.join(ROOT, `src/assets/logo-${name}.webp`));
await saveLogo(sharp(logo), 'rose');
const alpha = await sharp(logo).ensureAlpha().extractChannel(3).toBuffer();
await saveLogo(sharp({ create: { width, height, channels: 3, background: '#ffffff' } }).joinChannel(alpha), 'white');

// Ảnh chia sẻ mạng xã hội 1200x630.
const og = await sharp(byId(60165426)).extract({ left: 0, top: 135, width: 940, height: 494 }).resize(1200, 630).toBuffer();
await sharp(og).jpeg({ quality: 86 }).toFile(path.join(ROOT, 'public/og.jpg'));
console.log(`Xong ${jobs.length} ảnh, ${keep.size} file (${made} file mới nén)`);
