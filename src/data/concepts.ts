import photosJson from './photos.json';
import { widths } from '@/lib/widths';

export type Photo = { w: number; h: number; hash: string; tone: string[] };
type Ext = 'avif' | 'webp';
export const photos = photosJson as Record<string, Photo>;
export const photo = (key: string): Photo => {
  const p = photos[key];
  if (!p) throw new Error(`Không có ảnh "${key}"`);
  return p;
};
const file = (key: string, w: number, ext: Ext) => `/img/${key.replace('/', '-')}-${photo(key).hash}-${w}.${ext}`;
/** Đường dẫn ảnh nhỏ nhất còn đủ bề rộng yêu cầu. */
export const photoUrl = (key: string, min: number, ext: Ext = 'avif') => {
  const list = widths(photo(key).w, ext);
  return file(key, list.find((w) => w >= min) ?? list[list.length - 1], ext);
};
export const photoSet = (key: string, ext: Ext) => widths(photo(key).w, ext).map((w) => `${file(key, w, ext)} ${w}w`).join(', ');

export const groups = [
  { id: 'trong-treo', label: 'Trong trẻo' },
  { id: 'nghe-thuat', label: 'Nghệ thuật' },
  { id: 'ca-tinh', label: 'Cá tính' },
  { id: 'tet', label: 'Tết Đinh Mùi' },
  { id: 'giang-sinh', label: 'Giáng sinh' },
] as const;
export type GroupId = (typeof groups)[number]['id'];

export type Concept = {
  slug: string;
  name: string;
  group: GroupId;
  tone: string; // màu nền trang concept, lấy từ phông ảnh; luôn đủ tối cho chữ trắng
  text: string;
  setting: string;
  focus?: string; // object-position khi cắt ảnh bìa
};

export const concepts: Concept[] = [
  { slug: 'sen-hong', name: 'Sen Hồng', group: 'nghe-thuat', tone: '#93424f', focus: '50% 62%',
    text: 'Đoá sen lớn nở bung sau lưng, mẹ ngồi giữa lớp voan trắng, bình yên như đang nghe con cựa mình.',
    setting: 'Phông sen hồng, đầm lụa trắng, khăn voan' },
  { slug: 'tet-2027', name: 'Tết 2027', group: 'tet', tone: '#2f5a37', focus: '50% 30%',
    text: 'Áo dài gấm hồng, cành đào phai và nền xanh lá non. Tết đầu tiên của con, dù con còn ở trong bụng.',
    setting: 'Áo dài gấm hồng, hoa đào, rèm voan' },
  { slug: 'huyen-duong-tien-tu', name: 'Huyền Dương Tiên Tử', group: 'tet', tone: '#5b3d1c', focus: '50% 20%',
    text: 'Chú dê đen đeo trang sức vàng kề bên mẹ trong ánh chiều. Dành cho em bé tuổi Mùi thích xuất hiện hoành tráng.',
    setting: 'Đầm voan trắng, linh vật dê đen, ánh vàng' },
  { slug: 'son-duong-hoa-diem', name: 'Sơn Dương Hoả Diệm', group: 'tet', tone: '#6b0f17', focus: '50% 20%',
    text: 'Lụa đỏ cuộn như lửa, sơn dương lông vàng nằm chầu bên váy. Đỏ từ đầu đến cuối, may mắn từ trong bụng.',
    setting: 'Đầm lụa đỏ, linh vật sơn dương, vải bay' },
  { slug: 'mat-lenh-dinh-mui', name: 'Mật Lệnh Đinh Mùi', group: 'tet', tone: '#262c38', focus: '70% 20%',
    text: 'Suit đen, ánh nhìn lạnh và chú dê bạc cao hơn đầu người. Mẹ bầu này không cần dịu dàng.',
    setting: 'Suit đen, linh vật dê bạc, nền xám khói' },
  { slug: 'canh-buom', name: 'Cánh Bướm', group: 'trong-treo', tone: '#7a5c4c', focus: '50% 15%',
    text: 'Khăn voan dài đính bướm, đầm kem ôm lấy bụng tròn. Nhẹ đến mức tưởng gió vừa đi ngang.',
    setting: 'Đầm cúp ngực màu kem, voan đính bướm' },
  { slug: 'cam-tu-cau', name: 'Cẩm Tú Cầu', group: 'trong-treo', tone: '#7a5745', focus: '50% 10%',
    text: 'Bình cẩm tú cầu hồng trắng, váy lụa ánh ngọc trai và mái tóc cài hoa.',
    setting: 'Váy trễ vai ánh ngọc, hoa cẩm tú cầu' },
  { slug: 'happy-farm', name: 'Happy Farm', group: 'ca-tinh', tone: '#33582c', focus: '50% 15%',
    text: 'Nông trại vui vẻ với cừu con, rơm vàng và dây phơi đồ em bé. Dành cho mẹ hay cười.',
    setting: 'Áo bèo trắng, cừu con, rơm, giỏ trái cây' },
  { slug: 'khuc-sen', name: 'Khúc Sen', group: 'nghe-thuat', tone: '#434a2c', focus: '50% 20%',
    text: 'Sen hồng đậm trên nền xanh rêu, khăn trắng choàng vai, tóc tết dài. Một nét Á Đông rất tĩnh.',
    setting: 'Đầm trắng, khăn choàng, bình sen' },
  { slug: 'gui-con-yeu', name: 'Gửi Con Yêu', group: 'trong-treo', tone: '#37627f', focus: '50% 25%',
    text: 'Sơ mi trắng, tấm ảnh siêu âm và đôi giày bé xíu. Chụp để mai này đưa con xem.',
    setting: 'Sơ mi trắng, ảnh siêu âm, giày em bé' },
  { slug: 'dem-hoa', name: 'Đêm Hoa', group: 'nghe-thuat', tone: '#1c2a30', focus: '50% 25%',
    text: 'Ánh sáng tối như tranh sơn dầu, hoa mẫu đơn chìm sau lớp voan mỏng.',
    setting: 'Khăn voan, nền hoa tối, ánh sáng hội hoạ' },
  { slug: 'ly-trang', name: 'Ly Trắng', group: 'trong-treo', tone: '#8f4a62', focus: '50% 20%',
    text: 'Nền trắng tinh, đầm ren nổi hoa và những cành ly hồng. Trong trẻo đúng nghĩa.',
    setting: 'Đầm ren hoa, chuỗi ngọc, hoa ly' },
  { slug: 'nang-dao', name: 'Nắng Đào', group: 'trong-treo', tone: '#8a4f2c', focus: '50% 20%',
    text: 'Phông màu đào chín, váy trắng rộng và nụ cười trong nắng.',
    setting: 'Váy trắng dáng rộng, cẩm tú cầu, nền cam đào' },
  { slug: 'denim-ca-tinh', name: 'Denim Cá Tính', group: 'ca-tinh', tone: '#36342f', focus: '50% 15%',
    text: 'Áo yếm nâu, quần jeans mở cúc, bụng bầu khoe trọn. Đi khám thai mặc sao thì lên hình ngầu vậy.',
    setting: 'Áo yếm, jeans, kính mát, nền xám' },
  { slug: 'quy-co-hoa-hong', name: 'Quý Cô Hoa Hồng', group: 'ca-tinh', tone: '#6a1f28', focus: '50% 15%',
    text: 'Mũ cói, blazer trắng và bó hồng đỏ thẫm. Như bìa tạp chí thời trang có thêm em bé.',
    setting: 'Blazer trắng, mũ cói, hồng đỏ' },
  { slug: 'loa-ken', name: 'Loa Kèn', group: 'trong-treo', tone: '#703a20', focus: '50% 10%',
    text: 'Đồ len móc màu kem trên nền đất nung, vài nhánh loa kèn trắng bên cạnh.',
    setting: 'Bộ len móc, nơ cài tóc, hoa loa kèn' },
  { slug: 'giang-sinh-do', name: 'Giáng Sinh Đỏ', group: 'giang-sinh', tone: '#6d1013', focus: '50% 15%',
    text: 'Chiếc nơ đỏ khổng lồ, áo lông trắng và kẹo gậy. Món quà lớn nhất đang ở trong bụng.',
    setting: 'Áo lông trắng, nơ đỏ, kẹo gậy' },
  { slug: 'giang-sinh-trang', name: 'Giáng Sinh Trắng', group: 'giang-sinh', tone: '#7b2f33', focus: '30% 20%',
    text: 'Cây thông phủ tuyết, gấu bông và hộp quà. Cả nhà đang đợi thêm một người.',
    setting: 'Váy trắng, thông tuyết, gấu bông' },
  { slug: 'giang-sinh-an-lanh', name: 'Giáng Sinh An Lành', group: 'giang-sinh', tone: '#1f567a', focus: '40% 20%',
    text: 'Xanh băng, bịt tai bông và cây thông thắt nơ lụa.',
    setting: 'Bodysuit xanh, lông trắng, thông nơ xanh' },
];

export const getConcept = (slug: string) => concepts.find((c) => c.slug === slug);
export const photosOf = (slug: string) =>
  Object.keys(photos)
    .filter((k) => k.startsWith(slug + '/'));
