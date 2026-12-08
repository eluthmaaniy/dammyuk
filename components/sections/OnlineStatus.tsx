'use client';

import { useEffect, useState } from 'react';
import { profile } from '@/data/profile';

const formatters = profile.timezones.map(
  ({ timeZone }) =>
    new Intl.DateTimeFormat('en-GB', { timeZone, hour: 'numeric', minute: '2-digit' }),
);

export default function OnlineStatus() {
  const [times, setTimes] = useState<string[] | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTimes(formatters.map((formatter) => formatter.format(now)));
    };
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div>
      <p className="inline-flex items-center gap-2 rounded-full bg-hover/10 px-3 py-1 text-sm font-semibold text-accent">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full rounded-full bg-hover opacity-75 motion-safe:animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-hover" />
        </span>
        Online
      </p>
      <dl className="mt-3 space-y-1.5">
        {profile.timezones.map((tz, i) => (
          <div key={tz.timeZone} className="flex items-center justify-between gap-4 text-sm">
            <dt className="flex items-center gap-2 text-muted">
              <i className="ri-time-line text-accent" aria-hidden="true" />
              {tz.label}
            </dt>
            <dd className="min-w-[4.5rem] text-right font-medium tabular-nums text-heading">
              {times ? times[i] : '--:--'}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
