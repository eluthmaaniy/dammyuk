import { certifications, profile, projects, skills } from '@/data/profile';

const service = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: profile.name,
  url: profile.siteUrl,
  image: `${profile.siteUrl}/avatar.png`,
  description:
    'Shopify Partner helping store owners in Nigeria and the UK with store development, Google Shopping, SEO, and email marketing.',
  email: profile.email,
  telephone: profile.phoneTel,
  areaServed: [
    { '@type': 'Country', name: 'Nigeria' },
    { '@type': 'Country', name: 'United Kingdom' },
  ],
  knowsLanguage: 'English',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Shopify services',
    itemListElement: skills.map((skill) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: skill.name },
    })),
  },
  hasCredential: certifications.map((cert) => ({
    '@type': 'EducationalOccupationalCredential',
    name: cert.title,
    credentialCategory: 'certification',
    recognizedBy: { '@type': 'Organization', name: cert.issuer },
  })),
};

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: profile.name,
  url: profile.siteUrl,
  description: service.description,
  inLanguage: 'en-GB',
  publisher: { '@type': 'Organization', name: profile.name, url: profile.siteUrl },
};

const work = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Recent Shopify projects',
  itemListElement: projects.map((project, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: project.name,
    url: project.url,
  })),
};

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify([service, website, work]) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: new URL(item.path, profile.siteUrl).toString(),
    })),
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
