// Toàn bộ thông tin kinh doanh nằm ở đây. Đổi một nơi, cập nhật cả website.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL; // Vercel tự điền tên miền chính của dự án
export const site = {
  name: 'Ảnh Bầu GenZ',
  studio: 'Thỏ Mini Studio',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (vercel ? `https://${vercel}` : 'http://localhost:3000'),
  phone: '0707305816',
  phoneDisplay: '0707 305 816',
  address: 'Số 1 Đường A, Phú Thạnh, Tân Phú, TP.HCM',
  hours: '9:00 – 19:00, tất cả các ngày',
  geo: { lat: 10.7797283, lng: 106.6336347 },
  links: {
    phone: 'tel:0707305816',
    zalo: 'https://zalo.me/0707305816',
    messenger: 'https://m.me/AnhBauGenz',
    facebook: 'https://www.facebook.com/AnhBauGenz',
    maps: 'https://www.google.com/maps/place/Th%E1%BB%8F+Mini+studio/@10.7797283,106.6310598,17z/data=!4m6!3m5!1s0x31752f2c0c09785f:0x946077a69a30863a!8m2!3d10.7797283!4d106.6336347!16s%2Fg%2F11xrzvmf0k?hl=vi',
  },
  // Google Maps, xem ngày 30/12/2026
  rating: { score: '4,9', count: 150 },
} as const;

export const nav = [
  { href: '/concept', label: 'Concept' },
  { href: '/dich-vu', label: 'Dịch vụ' },
  { href: '/#bang-gia', label: 'Bảng giá' },
  { href: '/#quy-trinh', label: 'Buổi chụp' },
  { href: '/#danh-gia', label: 'Đánh giá' },
] as const;

export const WEEKEND_FEE = 200_000;
export const DEPOSIT = 200_000;
export const vnd = (n: number) => n.toLocaleString('vi-VN') + 'đ';

export const packages = [
  {
    id: '1-concept',
    name: '1 concept',
    price: 1_290_000,
    note: 'Gọn trong một buổi, hợp với mẹ đã ưng sẵn một bối cảnh.',
    items: [
      '1 concept chụp tại studio',
      'Makeup theo concept',
      'Trang phục, phụ kiện, nail box',
      'Nhận toàn bộ ảnh gốc',
    ],
  },
  {
    id: '2-concept',
    name: 'Combo 2 concept',
    price: 2_290_000,
    note: 'Một bộ trong trẻo, một bộ thật khác. Có luôn phần chụp cùng ba.',
    items: [
      '2 concept chụp tại studio',
      'Makeup, trang phục, phụ kiện, nail box',
      'Tặng 1 suất chụp cùng chồng',
      'Tặng 1 ảnh gỗ treo tường 20×30',
      'Nhận toàn bộ ảnh gốc',
    ],
  },
] as const;

export const extras = [
  { label: 'Chụp cùng chồng (gói 1 concept)', price: '+200.000đ' },
  { label: 'Chụp cùng bé hoặc người thân', price: '+200.000đ/người' },
  { label: 'Chụp cuối tuần', price: '+200.000đ' },
] as const;

export const services = [
  {
    id: 'tu-van',
    title: 'Tư vấn concept',
    photo: 'canh-buom/3',
    short: 'Mẹ gửi gu, ekip gợi ý bối cảnh, màu sắc và kiểu tóc hợp với dáng bầu của mẹ.',
    long: 'Mẹ chưa biết hợp concept nào cũng không sao. Nhắn studio vài tấm ảnh mẹ thích, tuần thai và chiều cao, ekip sẽ gợi ý bối cảnh cùng trang phục phù hợp rồi báo giá trước khi chốt lịch.',
    points: ['Xem trước ảnh thật của từng concept', 'Gợi ý theo tuần thai và dáng bầu', 'Báo rõ giá và các khoản ngoài gói'],
  },
  {
    id: 'makeup-trang-phuc',
    title: 'Makeup & trang phục',
    photo: 'khuc-sen/2',
    short: 'Mỹ phẩm an toàn cho bầu, váy áo gần như không giới hạn size, có sẵn phụ kiện.',
    long: 'Studio dùng mỹ phẩm an toàn cho mẹ bầu, không retinol và không salicylic acid. Trang phục, phụ kiện và nail box đã có sẵn theo từng concept, mẹ không cần thuê thêm ở ngoài.',
    points: ['Makeup khoảng 30–45 phút', 'Không retinol, không salicylic acid', 'Đồ của mẹ gần như không giới hạn size'],
  },
  {
    id: 'chup-anh-bau',
    title: 'Chụp ảnh bầu',
    photo: 'tet-2027/3',
    short: 'Ekip theo sát 1:1, chỉnh từng dáng tay, góc mặt để mẹ lên hình mà không mệt.',
    long: 'Mỗi concept chụp trong khoảng 30–45 phút tại studio ở Tân Phú. Ekip hướng dẫn từng động tác, mẹ xem ảnh ngay trong buổi chụp để yên tâm rằng mình đang rất xinh.',
    points: ['Ekip theo sát 1:1 suốt buổi', 'Xem ảnh ngay khi đang chụp', 'Có thể chụp cùng ba và các bé'],
  },
] as const;

export const steps = [
  {
    title: 'Chọn concept, giữ lịch',
    text: 'Mẹ nhắn studio để xem concept và ngày còn trống. Đặt cọc 200.000đ là lịch được giữ cho mẹ.',
    photo: 'studio-ekip',
    alt: 'Ekip Thỏ Mini Studio chỉnh dáng cho mẹ bầu và chồng trước ống kính',
    focus: '60% 62%',
  },
  {
    title: 'Makeup tại studio',
    text: 'Khoảng 30–45 phút với mỹ phẩm an toàn cho bầu. Tóc, trang phục và phụ kiện chuẩn bị theo đúng concept mẹ chọn.',
    photo: 'khuc-sen/5',
    alt: 'Mẹ bầu trang điểm trong trẻo, che khăn voan trắng',
    focus: '50% 22%',
  },
  {
    title: 'Lên hình',
    text: 'Mỗi concept khoảng 30–45 phút. Ekip hướng dẫn từng động tác và cho mẹ xem ảnh ngay trong buổi chụp.',
    photo: 'studio-chup',
    alt: 'Nhiếp ảnh gia Thỏ Mini Studio đang chụp mẹ bầu trong studio',
    focus: '40% 72%',
  },
  {
    title: 'Chọn ảnh, nhận ảnh',
    text: 'Mẹ nhận toàn bộ ảnh gốc và chọn những tấm muốn chỉnh. Ảnh chỉnh xong trong khoảng 7 ngày làm việc.',
    photo: 'gui-con-yeu/3',
    alt: 'Mẹ bầu cười tươi, cầm đôi giày em bé',
    focus: '50% 22%',
  },
] as const;

// Trích nguyên văn đánh giá công khai trên Google Maps của studio.
export const reviews = [
  {
    name: 'Trang Nguyễn',
    text: 'Buổi chụp bầu vô cùng ưng ý, nhân viên take care rất nhiệt tình, mình bầu bì mà chụp không thấy mệt gì, vô cùng vui vẻ và thoải mái.',
  },
  {
    name: 'Trân Châu',
    text: 'Các bạn hỗ trợ tạo dáng rất kỹ, nhất là với mẹ bầu thì từng động tác đều được hướng dẫn để lên hình đẹp mà vẫn thoải mái. Bạn makeup làm khá nhanh nhưng lớp makeup vẫn đẹp, tự nhiên và hợp với concept.',
  },
  {
    name: 'An Phạm',
    text: 'Chụp ảnh rất có tâm ạ, ảnh gốc xịn, xinh, mình ưng lắm. Các bạn nhân viên vs photograph siêu nhiệt tình, vui vẻ, dễ thương lắm nha. Đặc biệt khâu chỉ tạo dáng rất ư là slayyyyyy, makeup đẹp',
  },
  {
    name: 'Như Đỗ',
    text: 'Ekip nhiệt tình, dễ thương, chăm sóc khách rất kỹ từ khâu tạo dáng tới ngoại hình để khách lên hình được đẹp nhất. Có cả ghế massage cho chồng sử dụng trong lúc đợi.',
  },
  {
    name: 'Nhị Đặng',
    text: 'Ekip là bạn Kim và Nhã và các bạn khác cũng thấy vui vẻ, rất có tâm và hỗ trợ rất nhiệt tình để có những hình ảnh đẹp và chất lượng.',
  },
] as const;

export const faqs = [
  {
    q: 'Bầu mấy tuần thì chụp đẹp?',
    a: 'Thường từ tuần 24 trở lên, khi bụng đã tròn rõ. Mẹ mang thai bé thứ hai, thứ ba có thể chụp sớm hơn vì bụng lớn nhanh hơn.',
  },
  {
    q: 'Buổi chụp mất bao lâu?',
    a: 'Makeup khoảng 30–45 phút, mỗi concept chụp thêm khoảng 30–45 phút. Thấy mệt mẹ cứ nói ekip để nghỉ rồi chụp tiếp.',
  },
  {
    q: 'Mỹ phẩm có an toàn cho mẹ bầu không?',
    a: 'Studio dùng mỹ phẩm an toàn cho bầu, không retinol và không salicylic acid. Nếu da mẹ nhạy cảm hoặc từng dị ứng, mẹ ghi vào phần lời nhắn khi đặt lịch để ekip chuẩn bị trước.',
  },
  {
    q: 'Mẹ tăng cân nhiều, có mặc vừa trang phục không?',
    a: 'Có. Trang phục cho mẹ gần như không giới hạn size, mẹ cứ nhắn số đo khi đặt lịch để ekip chọn sẵn đồ vừa vặn.',
  },
  {
    q: 'Ba và các bé chụp cùng được không?',
    a: 'Được. Combo 2 concept đã tặng một suất chụp cùng chồng. Với gói 1 concept, chụp cùng chồng, bé hoặc người thân thêm 200.000đ mỗi người.',
  },
  {
    q: 'Đặt cọc bao nhiêu và khi nào nhận ảnh?',
    a: 'Mẹ cọc 200.000đ để giữ lịch. Ảnh gốc được gửi toàn bộ, ảnh chỉnh sửa hoàn thành trong khoảng 7 ngày làm việc kể từ lúc mẹ chọn ảnh.',
  },
] as const;
