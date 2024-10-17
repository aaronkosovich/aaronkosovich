'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import clsx from 'clsx';

const links = [
  { name: 'Essays', href: '/essays' },
  { name: 'Projects', href: '/projects' },
  { name: 'Reading', href: '/recommended' },
  { name: 'Travel', href: '/travel' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <>
      <Link
        href="/"
        className={clsx(
          'text-lg font-bold', // Base styles
          {
            'text-blue-500 underline': pathname === '/', // Active path styles
            'text-gray-100': pathname !== '/', // Default text for non-active
          }
        )}
      >
        Aaron Kosovich
      </Link>

      <nav className="nav-links flex space-x-4 mt-4">
        {links.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className={clsx(
              'p-2 text-sm font-medium', // Base styles
              {
                'text-blue-500 underline': pathname === link.href, // Active path styles
                'text-gray-100 hover:text-blue-300': pathname !== link.href, // Default and hover styles
              }
            )}
          >
            {link.name}
          </Link>
        ))}
      </nav>
    </>
  );
}
