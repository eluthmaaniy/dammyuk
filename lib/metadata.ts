import type { Metadata } from 'next';
import { profile } from '@/data/profile';

export const defaultDescription =
  'Dammy Inc is a Shopify Partner in Nigeria and the UK. Store development, Google Shopping, SEO, and email that turn a Shopify store into a profitable asset.';

export function createMetadata(overrides?: {
  title?: string;
  description?: string;
  path?: string;
}): Metadata {
  const path = overrides?.path ?? '/';
  const title = overrides?.title ?? `${profile.name} | Shopify Partner`;
  const description = overrides?.description ?? defaultDescription;

  return {
    metadataBase: new URL(profile.siteUrl),
    title,
    description,
    alternates: { canonical: path },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: path,
      siteName: profile.name,
      type: 'website',
      locale: 'en_GB',
      images: [{ url: '/avatar.png', alt: `${profile.name}, Shopify Partner` }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/avatar.png'],
    },
  };
}
