/**
 * Returns a responsive srcSet string using the 640w mobile variant (-sm.jpg)
 * and the 1400w full variant for summit JPEG assets.
 */
export function getSummitSrcSet(src: string): string | undefined {
  if (!/\.(jpe?g)$/i.test(src)) return undefined;
  const smSrc = src.replace(/\.(jpe?g)$/i, '-sm.jpg');
  return `${smSrc} 640w, ${src} 1400w`;
}
