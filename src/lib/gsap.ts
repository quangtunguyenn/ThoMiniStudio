'use client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import { later } from './later';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
// Hiệu ứng luôn chạy, kể cả khi thiết bị bật "giảm chuyển động".
// Muốn tôn trọng thiết lập đó, đổi lại thành '(prefers-reduced-motion: no-preference)'.
export const MOTION_OK = 'all';
export { gsap, ScrollTrigger, SplitText, useGSAP };

type Setup = (context: gsap.Context, contextSafe: <T extends Function>(f: T) => T) => void | (() => void);
/** Như useGSAP, nhưng lần đầu mở trang thì xếp hàng chờ để không dồn việc vào cùng một lúc. */
export const useGSAPLater = (setup: Setup, options: { scope: React.RefObject<Element | null> }) =>
  useGSAP((context, contextSafe) => later(() => context.add(() => setup(context, contextSafe as Parameters<Setup>[1]))), options);
