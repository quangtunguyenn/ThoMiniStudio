# Ảnh Bầu GenZ – Thỏ Mini Studio

Website giới thiệu concept, dịch vụ và đặt lịch chụp ảnh bầu. Next.js (App Router), TypeScript, GSAP ScrollTrigger, Lenis.

## Chạy dự án

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Đưa lên Vercel

Nhập repo vào Vercel và giữ nguyên các thiết lập mặc định. Sitemap, ảnh chia sẻ và SEO tự dùng tên miền chính của dự án trên Vercel. Muốn chỉ định tên miền khác, đặt biến môi trường `NEXT_PUBLIC_SITE_URL=https://ten-mien` rồi build lại.

## Sửa nội dung ở đâu

| Cần sửa | File |
| --- | --- |
| SĐT, địa chỉ, giờ mở cửa, giá, dịch vụ, đánh giá, câu hỏi | `src/data/site.ts` |
| Tên, mô tả, màu nền từng concept | `src/data/concepts.ts` |
| Ảnh thuộc concept nào, ảnh nào là bìa | `scripts/build-images.mjs`, rồi chạy `npm run images` |
| Màu, cỡ chữ, khoảng cách chung | `src/app/globals.css` |

Thư mục `Tư liệu-...` là ảnh gốc của khách, không đưa lên git. Website chỉ dùng bản đã nén trong `public/img`.

## Ảnh và tốc độ tải

- `npm run images` nén mỗi ảnh thành AVIF và WebP ở nhiều bề rộng (`src/lib/widths.ts`). Lần đầu mất khoảng 10 phút, các lần sau chỉ nén ảnh mới hoặc ảnh đã đổi. Cần Node 22.18 trở lên.
- Tên file có mã băm nội dung nên trình duyệt được lưu vĩnh viễn (`next.config.ts`). Không sửa tay file trong `public/img`.
- Dùng component `Photo` để hiển thị ảnh, và khai báo `sizes` đúng với bề rộng thật trên màn hình.
- Hiệu ứng của các section được dựng lần lượt sau khi trang hiện ra (`src/lib/later.ts`).

## Form đặt lịch

Form kiểm tra dữ liệu, soạn sẵn phiếu, chép vào clipboard rồi mở Zalo hoặc Messenger để khách gửi. Chưa có backend nên phiếu không tự gửi về studio. Khi có API, thay phần xử lý trong hàm `submit` của `src/components/BookingForm.tsx`.
