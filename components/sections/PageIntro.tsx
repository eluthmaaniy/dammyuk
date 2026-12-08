import Link from 'next/link';

export default function PageIntro({
  id,
  eyebrow,
  title,
}: {
  id: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <div>
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm font-medium text-muted transition-colors hover:text-accent"
      >
        <i className="ri-arrow-left-line" aria-hidden="true" /> Back to profile
      </Link>
      <h2 id={id} className="section-eyebrow mt-6">
        {eyebrow}
      </h2>
      <p className="mt-3 text-2xl font-bold text-heading">{title}</p>
    </div>
  );
}
