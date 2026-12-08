import type { projects } from '@/data/profile';

type Project = (typeof projects)[number];

function hostOf(url: string) {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export default function ProjectCard({ project }: { project: Project }) {
  const host = hostOf(project.url);

  return (
    <a href={project.url} target="_blank" rel="noopener noreferrer" className="card block overflow-hidden">
      <div className="flex items-center gap-2 border-b border-line bg-neutral-50 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#FF5F57]" aria-hidden="true" />
        <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" aria-hidden="true" />
        <span className="h-2 w-2 rounded-full bg-[#28C840]" aria-hidden="true" />
        <span className="min-w-0 flex-1 truncate text-center text-xs text-muted">{host}</span>
      </div>
      <div className="aspect-[16/10] overflow-hidden bg-neutral-100">
        <img
          src={project.image}
          alt={`${project.name} homepage`}
          className="h-full w-full object-cover object-top"
        />
      </div>
      <div className="flex items-center justify-between gap-3 p-4">
        <h3 className="min-w-0 font-semibold leading-snug text-heading">{project.name}</h3>
        <i className="ri-arrow-right-up-line text-lg text-accent" aria-hidden="true" />
      </div>
    </a>
  );
}
