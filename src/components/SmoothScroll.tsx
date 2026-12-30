'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';
import { reveal } from '@/lib/reveal';
import { updateTriggers } from '@/lib/shiftPage';

let lenis: Lenis | null = null;
export const getLenis = () => lenis;
export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y, { duration: 1.2 });
  else window.scrollTo({ top: y });
}

/** Cuộn mượt + các hiệu ứng dùng chung, khai báo bằng thuộc tính data-* trong markup. */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches) return;
    const instance = new Lenis({ lerp: 0.11, respectReducedMotion: false, anchors: { offset: -72 } });
    lenis = instance;
    instance.on('scroll', updateTriggers);
    const tick = (t: number) => instance.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis = null;
    };
  }, []);

  useGSAP(
    (context) => (window.matchMedia(MOTION_OK).matches ? reveal(context) : undefined),
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
