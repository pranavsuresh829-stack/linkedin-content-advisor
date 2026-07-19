'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const links = [
  { href: '/write', label: 'Write' },
  { href: '/analytics', label: 'Analytics' },
  { href: '/voice', label: 'Voice' },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="border-b border-black/10">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          LinkedIn Content Advisor
        </Link>
        <nav className="flex gap-1">
          {links.map((link) => {
            const active = pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  'rounded-md px-3 py-1.5 text-sm transition-colors',
                  active ? 'bg-ink text-paper' : 'text-ink/70 hover:bg-black/5'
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
