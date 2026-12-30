'use client';
import { useSyncExternalStore } from 'react';

// Concept đang chọn trong form đặt lịch, để ảnh bên cạnh form đổi theo.
let picked = '';
const listeners = new Set<() => void>();
export function pickConcept(slug: string) {
  if (slug === picked) return;
  picked = slug;
  listeners.forEach((f) => f());
}
const subscribe = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f); }; };
export const usePickedConcept = () => useSyncExternalStore(subscribe, () => picked, () => '');
