'use client';
import { useEffect, useRef, useState } from 'react';

/** Bản đồ Google nặng khoảng 0,5 MB nên chỉ tải khi khách cuộn gần tới (loading="lazy" của trình duyệt tải quá sớm). */
export function LazyMap({ src, title, className }: { src: string; title: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '400px 0px' });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={box} className={className}>
      {near && <iframe title={title} src={src} referrerPolicy="no-referrer-when-downgrade" style={{ width: '100%', height: '100%', border: 0, display: 'block' }} />}
    </div>
  );
}
