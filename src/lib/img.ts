/** Buat srcset dari URL Unsplash (mengganti parameter w=). */
export function srcset(src: string, widths: number[]): string | undefined {
  if (!/[?&]w=\d+/.test(src)) return undefined;
  return widths.map((w) => `${src.replace(/([?&])w=\d+/, `$1w=${w}`)} ${w}w`).join(', ');
}
