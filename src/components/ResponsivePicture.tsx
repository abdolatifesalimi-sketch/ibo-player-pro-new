import React from 'react';

interface ResponsivePictureProps {
  src: string;
  alt: string;
  className?: string;
  sizes: string;
  widths?: number[];
  width?: number;
  height?: number;
  priority?: 'lcp' | 'eager' | 'lazy';
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
}

export function getWebpSrcSet(src: string, widths: number[] = [640, 1280]): string | null {
  if (!src.endsWith('.jpg')) return null;
  const base = src.slice(0, -4);
  return widths
    .map((w) => (w >= 1280 ? `${base}.webp ${w}w` : `${base}-${w}.webp ${w}w`))
    .join(', ');
}

export function ResponsivePicture({
  src,
  alt,
  className,
  sizes,
  widths = [640, 1280],
  width = 1280,
  height = 720,
  priority = 'lazy',
  referrerPolicy = 'no-referrer',
}: ResponsivePictureProps) {
  const webpSrcSet = getWebpSrcSet(src, widths);

  return (
    <picture className="block w-full h-full">
      {webpSrcSet && <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        referrerPolicy={referrerPolicy}
        loading={priority === 'lazy' ? 'lazy' : 'eager'}
        decoding={priority === 'lcp' ? 'sync' : 'async'}
        fetchPriority={priority === 'lcp' ? 'high' : undefined}
        className={className}
      />
    </picture>
  );
}
