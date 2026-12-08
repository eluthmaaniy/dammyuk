import BuyerResultCard from '@/components/gallery/BuyerResultCard';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import PageIntro from '@/components/sections/PageIntro';
import { buyerResults } from '@/data/profile';
import { createMetadata } from '@/lib/metadata';

export const metadata = createMetadata({
  title: 'Results | Dammy Inc',
  description:
    'Buyer results from Dammy Inc, a Shopify Partner. Watch recorded store outcomes from Shopify work for orders, campaigns, and growth.',
  path: '/results',
});

export default function ResultsPage() {
  return (
    <section aria-labelledby="results-heading">
      <BreadcrumbJsonLd
        items={[
          { name: 'About', path: '/' },
          { name: 'Results', path: '/results' },
        ]}
      />
      <PageIntro id="results-heading" eyebrow="Results" title="Buyer results" />
      <p className="mt-4 max-w-3xl leading-relaxed text-body">
        Recorded outcomes from Shopify stores Dammy has worked on.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {buyerResults.map((result) => (
          <BuyerResultCard key={result.id} result={result} />
        ))}
      </div>
    </section>
  );
}
