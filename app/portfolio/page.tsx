import ProjectCard from '@/components/projects/ProjectCard';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import PageIntro from '@/components/sections/PageIntro';
import { projects } from '@/data/profile';
import { createMetadata } from '@/lib/metadata';

export const metadata = createMetadata({
  title: 'Portfolio | Dammy Inc',
  description:
    'Recent Shopify stores designed and built by Dammy Inc, including skincare, fashion, and specialist retail brands in the UK and beyond.',
  path: '/portfolio',
});

export default function PortfolioPage() {
  return (
    <section aria-labelledby="portfolio-heading">
      <BreadcrumbJsonLd
        items={[
          { name: 'About', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
        ]}
      />
      <PageIntro id="portfolio-heading" eyebrow="Portfolio" title="Recent projects and designs" />
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.url} project={project} />
        ))}
      </div>
    </section>
  );
}
