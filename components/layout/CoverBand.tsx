import { profile } from '@/data/profile';
import { publicImage } from '@/lib/public-image';

export default function CoverBand() {
  const cover = publicImage(profile.coverFile);

  if (cover) {
    return (
      <div className="relative overflow-hidden bg-heading text-white">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgb(29 191 115 / 0.28) 0%, rgb(15 85 51 / 0.2) 12%, transparent 32%)',
          }}
          aria-hidden="true"
        />
        <div className="container relative mx-auto flex items-center justify-between gap-6 px-4 py-8 sm:py-12 md:min-h-48 md:py-16">
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-[0.18em] text-hover sm:text-xs">SHOPIFY PARTNER</p>
            <p className="mt-2 text-3xl font-bold leading-none sm:text-5xl">Dammy Inc</p>
            <p className="mt-3 max-w-xl text-sm leading-snug text-white/80 sm:text-base">
              Store development · Google Shopping · SEO · Email
            </p>
          </div>
          <svg
            viewBox="0 0 120 110"
            className="hidden h-20 w-20 shrink-0 sm:block md:h-28 md:w-28"
            aria-hidden="true"
          >
            <g fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2">
              <rect x="14" y="28" width="92" height="70" rx="8" />
              <path d="M36 28v-8a24 24 0 0 1 48 0v8" />
              <path d="M36 58h28M36 72h18" stroke="#1DBF73" strokeOpacity="1" />
            </g>
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-40 w-full overflow-hidden bg-accent sm:h-52 md:h-64">
      <div className="cover-placeholder absolute inset-0" aria-hidden="true">
        <div className="container mx-auto flex h-full items-end justify-end px-4 pb-5 md:items-center md:pb-0">
          <span className="select-none text-right text-4xl font-bold tracking-tight text-white/15 sm:text-5xl">
            Dammy
          </span>
        </div>
      </div>
    </div>
  );
}
