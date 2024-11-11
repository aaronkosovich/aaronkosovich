'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import clsx from 'clsx';

const links = [
  // { name: 'Experience', href: '/writing/experience' },
];

export default function Writing() {
  const pathname = usePathname();

  return (
    <div>
      <main className="essay-container essay-padding h-screen bg-gray-100">
        <h1 className="text-4xl font-bold text-blue-600">Writing</h1>
        <br />
        <p className="mt-4 text-lg">
          An author I admire once said that writing down your ideas helps to transform them from vague to bad. I'll post a few of my own soon.
        </p>
        <br />
        {links.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className={clsx(
              'text-blue-500 underline p-2 text-sm font-medium', // Apply default styles
              {
                'underline': pathname === link.href, // Apply underline when active
                'hover:text-blue-300': pathname !== link.href, // Change hover color when not active
              }
            )}
          >
            <u>{link.name}</u>
          </Link>
        ))}
      </main>
    </div>
  );
}
