'use client';

import { useEffect, useState } from 'react';
import type { buyerResults } from '@/data/profile';

type Result = (typeof buyerResults)[number];

type LoadedVideo = {
  title: string;
  src: string;
  poster: string;
};

export default function BuyerResultCard({ result }: { result: Result }) {
  const [video, setVideo] = useState<LoadedVideo | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch(`/api/buyer-video?id=${result.id}&key=${result.key}`)
      .then((response) => (response.ok ? response.json() : null))
      .then((data: LoadedVideo | null) => {
        if (!cancelled && data?.src) setVideo(data);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [result.id, result.key]);

  return (
    <figure className="card overflow-hidden">
      <div className="aspect-video bg-heading">
        {video ? (
          <video
            controls
            playsInline
            preload="metadata"
            poster={video.poster}
            src={video.src}
            className="h-full w-full bg-black object-contain"
          />
        ) : (
          <div className="h-full w-full animate-pulse bg-neutral-200" />
        )}
      </div>
      <figcaption className="px-4 py-3 text-sm font-semibold text-heading">
        {video?.title ?? 'Buyer result'}
      </figcaption>
    </figure>
  );
}
