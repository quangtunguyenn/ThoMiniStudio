/**
 * Hàng đợi cho phần dựng hiệu ứng lúc mở trang: mỗi việc chạy trong một lượt riêng để trình duyệt
 * kịp vẽ và nhận thao tác ở giữa. Khi trang đã mở xong hoặc người dùng không ở đầu trang thì chạy ngay.
 */
const queue: (() => void)[] = [];
let state: 'idle' | 'running' | 'done' = 'idle';

function run() {
  const job = queue.shift();
  if (!job) { state = 'done'; return; }
  job();
  setTimeout(run, 16);
}

export function later(job: () => void) {
  if (state === 'done' || window.scrollY > 0) { job(); return () => {}; }
  queue.push(job);
  if (state === 'idle') { state = 'running'; setTimeout(run, 80); }
  return () => { const i = queue.indexOf(job); if (i >= 0) queue.splice(i, 1); };
}
