import Link from 'next/link';
import BuyerResultCard from '@/components/gallery/BuyerResultCard';
import { createMetadata } from '@/lib/metadata';
import ProjectCard from '@/components/projects/ProjectCard';
import {
  aboutParagraphs,
  buyerResults,
  certifications,
  partners,
  profile,
  projects,
  skills,
} from '@/data/profile';

const whatsappHref = `${profile.whatsappUrl}?text=${encodeURIComponent(profile.whatsappMessage)}`;

export const metadata = createMetadata({
  title: 'Dammy Inc | Shopify Partner',
  description:
    'Dammy Inc is a Shopify Partner in Nigeria and the UK. Store development, Google Shopping, SEO, and email that turn a Shopify store into a profitable asset.',
  path: '/',
});

export default function HomePage() {
  const featuredResults = buyerResults.slice(0, 2);
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="space-y-16">
      <section id="about" aria-label="About">
        <h2 className="section-eyebrow">About</h2>
        <div className="mt-5 max-w-3xl space-y-4 text-base leading-relaxed text-body md:text-lg">
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 inline-flex">
          <i className="ri-whatsapp-line text-lg leading-none" aria-hidden="true" />
          Contact me to get started
        </a>
      </section>

      <section aria-labelledby="partners-heading">
        <h2 id="partners-heading" className="section-eyebrow">
          Trusted partners
        </h2>
        <ul className="mt-4 grid grid-cols-2 items-stretch gap-2 sm:grid-cols-3">
          {partners.map((partner) => (
            <li
              key={partner.name}
              className="flex items-center gap-2 rounded-lg border border-line bg-white px-2.5 py-1.5"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-heading text-sm leading-none text-white">
                <i className={`${partner.icon} leading-none`} aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold leading-none text-heading">{partner.name}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="skills-heading">
        <h2 id="skills-heading" className="section-eyebrow">
          Skills
        </h2>
        <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {skills.map((skill) => (
            <li
              key={skill.name}
              className="flex items-center gap-2.5 rounded-lg border border-line bg-white px-3 py-2"
            >
              <i className={`${skill.icon} text-lg leading-none text-heading`} aria-hidden="true" />
              <span className="text-sm font-medium leading-tight text-heading">{skill.name}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="certifications-heading">
        <h2 id="certifications-heading" className="section-eyebrow">
          Certifications
        </h2>
        <ol className="mt-4 flex flex-col md:flex-row md:items-center md:py-6">
          {certifications.map((cert, index) => (
            <li key={cert.title} className="flex min-w-0 flex-1 flex-col items-center md:flex-row">
              <article
                className={`flex w-full items-center gap-2.5 rounded-lg border border-line bg-white px-3 py-2 ${
                  index === 0 ? 'md:translate-y-6' : index === 1 ? '' : 'md:-translate-y-6'
                }`}
              >
                <i className={`${cert.icon} shrink-0 text-lg leading-none text-heading`} aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold leading-tight text-heading">{cert.title}</span>
                  <span className="mt-0.5 block text-xs text-muted">
                    {cert.issuer} · {cert.year}
                  </span>
                </span>
              </article>
              {index < certifications.length - 1 ? (
                <span className="flex h-7 items-center justify-center text-heading md:h-auto md:w-8" aria-hidden="true">
                  <i className="ri-link text-base md:rotate-0 rotate-90" />
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="results-heading">
        <h2 id="results-heading" className="section-eyebrow">
          Results
        </h2>
        <p className="mt-3 text-2xl font-bold text-heading">Buyer results</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {featuredResults.map((result) => (
            <BuyerResultCard key={result.id} result={result} />
          ))}
        </div>
        <Link href="/results" className="btn-primary mt-8 inline-flex">
          View results ({buyerResults.length})
          <i className="ri-arrow-right-line" aria-hidden="true" />
        </Link>
      </section>

      <section aria-labelledby="projects-heading">
        <h2 id="projects-heading" className="section-eyebrow">
          Portfolio
        </h2>
        <p className="mt-3 text-2xl font-bold text-heading">Recent projects and designs</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.url} project={project} />
          ))}
        </div>
        <Link href="/portfolio" className="btn-primary mt-8 inline-flex">
          View portfolio ({projects.length})
          <i className="ri-arrow-right-line" aria-hidden="true" />
        </Link>
      </section>

    </div>
  );
}
