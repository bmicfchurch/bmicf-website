import Image from 'next/image';
import {urlFor} from '@/sanity/lib/image';
import type {CmsImage} from '@/sanity/lib/types';

type Props = {
  image?: CmsImage;
  width: number;
  height: number;
  sizes: string;
  className?: string;
  fallback?: string;
  fallbackAlt?: string;
  priority?: boolean;
};

export function SanityImage({image, width, height, sizes, className, fallback, fallbackAlt = '', priority = false}: Props) {
  if (!image?.asset?._ref && !image?.asset?._id) {
    return fallback ? <Image src={fallback} alt={fallbackAlt} width={width} height={height} sizes={sizes} className={className} priority={priority} /> : <div aria-hidden="true" className={`bg-site-alternate ${className || ''}`} />;
  }

  const src = urlFor(image).width(width * 2).height(height * 2).fit('crop').auto('format').url();
  return <Image src={src} alt={image.alt || ''} width={width} height={height} sizes={sizes} className={className} priority={priority} />;
}
