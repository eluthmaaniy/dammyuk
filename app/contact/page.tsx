import ContactForm from '@/components/contact/ContactForm';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import PageIntro from '@/components/sections/PageIntro';
import { profile } from '@/data/profile';
import { createMetadata } from '@/lib/metadata';

export const metadata = createMetadata({
  title: 'Contact | Dammy Inc',
  description:
    'Contact Dammy Inc on WhatsApp, phone, or email for Shopify store development, Google Shopping, SEO, and email marketing.',
  path: '/contact',
});

const channels = [
  {
    href: `tel:${profile.phoneTel}`,
    icon: 'ri-phone-line',
    label: 'Call',
    value: profile.phoneDisplay,
    external: false,
  },
  {
    href: `mailto:${profile.email}`,
    icon: 'ri-mail-line',
    label: 'Email',
    value: profile.email,
    external: false,
  },
  {
    href: `${profile.whatsappUrl}?text=${encodeURIComponent(profile.whatsappMessage)}`,
    icon: 'ri-whatsapp-line',
    label: 'WhatsApp',
    value: profile.phoneDisplay,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <section aria-labelledby="contact-heading">
      <BreadcrumbJsonLd
        items={[
          { name: 'About', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />
      <PageIntro id="contact-heading" eyebrow="Contact" title="Contact me to get started" />
      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <ContactForm />
        </div>
        <ul className="grid content-start gap-4 lg:col-span-2">
          {channels.map((channel) => (
            <li key={channel.label}>
              <a
                href={channel.href}
                {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="card flex items-center gap-3 p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-hover/10 text-xl text-hover">
                  <i className={channel.icon} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-muted">{channel.label}</span>
                  <span className="block break-all font-semibold text-heading">{channel.value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
