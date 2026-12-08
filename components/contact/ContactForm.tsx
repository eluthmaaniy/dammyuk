'use client';

import { useId, type FormEvent } from 'react';
import { profile } from '@/data/profile';

const fieldClass =
  'mt-1.5 block w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-heading placeholder:text-muted/70 transition-colors focus:border-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-hover/40';

export default function ContactForm() {
  const id = useId();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const subject = `Message from ${name}`;
    const body = `${message}\n\nFrom: ${name}\nEmail: ${email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={onSubmit} className="card p-5 sm:p-6" aria-label="Contact form">
      <div className="space-y-4">
        <div>
          <label htmlFor={`${id}-name`} className="text-sm font-medium text-heading">
            Name
          </label>
          <input id={`${id}-name`} name="name" type="text" autoComplete="name" required className={fieldClass} />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="text-sm font-medium text-heading">
            Email
          </label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" required className={fieldClass} />
        </div>
        <div>
          <label htmlFor={`${id}-message`} className="text-sm font-medium text-heading">
            Message
          </label>
          <textarea id={`${id}-message`} name="message" rows={5} required className={`${fieldClass} resize-y`} />
        </div>
      </div>
      <button type="submit" className="btn-primary mt-6 inline-flex">
        <i className="ri-mail-send-line text-lg leading-none" aria-hidden="true" />
        Send message
      </button>
    </form>
  );
}
