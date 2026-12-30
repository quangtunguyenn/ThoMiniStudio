// Vẽ cánh sen bằng công thức để nối tiếp đoá sen trong ảnh hero.
const f = (n: number) => n.toFixed(1);

export function petal(angle: number, inner: number, len: number, width: number) {
  const a = (angle * Math.PI) / 180;
  const at = (r: number, off: number) => [f(Math.cos(a) * r - Math.sin(a) * off), f(Math.sin(a) * r + Math.cos(a) * off)].join(' ');
  const tip = at(inner + len, 0);
  const base = at(inner, 0);
  return {
    outline: `M${base} C${at(inner + len * 0.25, width)} ${at(inner + len * 0.7, width)} ${tip} C${at(inner + len * 0.7, -width)} ${at(inner + len * 0.25, -width)} ${base}`,
    veins: [0.42, 0, -0.42].map((k) => `M${at(inner + len * 0.16, k * width * 0.35)} Q${at(inner + len * 0.5, k * width * 1.05)} ${at(inner + len * (k ? 0.76 : 0.88), k * width * 0.4)}`),
  };
}

export const ring = (count: number, inner: number, len: number, width: number, offset = 0) =>
  Array.from({ length: count }, (_, i) => petal(offset + (360 / count) * i, inner, len, width));
