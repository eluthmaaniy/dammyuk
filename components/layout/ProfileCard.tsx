import OnlineStatus from '@/components/sections/OnlineStatus';
import { profile } from '@/data/profile';
import { publicImage } from '@/lib/public-image';

export default function ProfileCard() {
  const avatar = publicImage(profile.avatarFile);
  const cover = publicImage(profile.coverFile);

  return (
    <aside
      aria-label="Profile"
      className={`relative lg:sticky lg:top-6 lg:col-span-4 lg:self-start xl:col-span-3 ${
        cover ? '' : 'lg:-mt-24'
      }`}
    >
      <div className="lg:rounded-card lg:border lg:border-line lg:bg-white lg:p-6 lg:shadow-card">
        <div className={cover ? 'pt-6 lg:pt-0' : 'absolute -top-16 left-0 lg:static'}>
          <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-white text-neutral-300 shadow-md ring-2 ring-hover sm:h-32 sm:w-32">
            {avatar ? (
              <img src={avatar} alt="" className="h-full w-full object-cover object-top" />
            ) : (
              <i className="ri-user-3-line text-4xl" aria-hidden="true" />
            )}
          </div>
        </div>
        <div className={cover ? 'pt-4 lg:pt-5' : 'pt-16 sm:pt-20 lg:pt-5'}>
          <h1 className="text-2xl font-bold leading-tight text-heading">{profile.name}</h1>
          <p className="mt-2 text-sm leading-relaxed text-body">
            {profile.tagline[0]}
            <span className="mt-1 block">{profile.tagline[1]}</span>
          </p>

          <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-body lg:flex-col">
            <div className="flex items-center gap-2">
              <dt>
                <i className="ri-map-pin-line text-hover" aria-hidden="true" />
                <span className="sr-only">Locations</span>
              </dt>
              <dd>{profile.locations.join(' · ')}</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt>
                <i className="ri-global-line text-hover" aria-hidden="true" />
                <span className="sr-only">Languages</span>
              </dt>
              <dd>{profile.languages.join(' · ')}</dd>
            </div>
          </dl>

          <div className="mt-5 border-t border-line pt-4">
            <OnlineStatus />
          </div>

          <a
            href={`${profile.whatsappUrl}?text=${encodeURIComponent(profile.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-5 flex"
          >
            <i className="ri-whatsapp-line text-lg leading-none" aria-hidden="true" />
            Contact
          </a>
        </div>
      </div>
    </aside>
  );
}
