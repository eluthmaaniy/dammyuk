'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navLinks } from '@/data/profile';

export default function PageNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Pages"
      className="sticky top-0 z-20 -mx-4 border-b border-line bg-neutral-50/90 px-4 backdrop-blur lg:mx-0 lg:px-0"
    >
      <ul className="no-scrollbar flex gap-3 overflow-x-auto whitespace-nowrap text-[13px] font-medium sm:gap-5 sm:text-sm md:gap-8 md:text-base">
        {navLinks.map((link) => {
          const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`nav-link ${active ? 'nav-link-active' : ''}`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
