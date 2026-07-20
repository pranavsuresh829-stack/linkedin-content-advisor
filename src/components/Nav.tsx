'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import CairnMascot from './CairnMascot';

const links = [
  { href: '/write', label: 'LinkedIn' },
  { href: '/instagram', label: 'Instagram' },
  { href: '/analytics', label: 'Analytics' },
  { href: '/voice', label: 'Voice' },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="border-b border-shadow-blue/30 bg-glacier">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <CairnMascot className="h-9 w-auto" />
          <span className="font-display text-base font-medium tracking-tight text-twilight">Cairn</span>
        </Link>
        <nav className="flex gap-1">
          {links.map((link) => {
            const active = pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                  active ? 'bg-twilight text-glacier' : 'text-twilight/60 hover:bg-twilight/10'
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
