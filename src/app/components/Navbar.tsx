"use client";

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Navbar() {
  // Get the current path
  const pathname = usePathname();

  // Local state to manage active path
  const [activePath, setActivePath] = useState(pathname);

  // Update active path whenever pathname changes
  useEffect(() => {
    setActivePath(pathname); // Set activePath whenever the route changes
  }, [pathname]);

  return (
    <>
      {/* Title on the left */}
      <Link href="/" className={activePath === '/' ? 'text-blue-500 underline' : ''}>
        Aaron Kosovich
      </Link>
      {/* <div className="text-lg font-bold">Aaron Kosovich</div> */}

      {/* Nav links with active path highlighting */}
      <nav className="nav-links flex space-x-4"> {/* Add spacing between links */}
        <Link href="/essays" className={activePath === '/essays' ? 'text-blue-500 underline' : ''}>
          Essays
        </Link>
        <Link href="/projects" className={activePath === '/projects' ? 'text-blue-500 underline' : ''}>
          Projects
        </Link>
        <Link href="/recommended" className={activePath === '/recommended' ? 'text-blue-500 underline' : ''}>
          Reading
        </Link>
        <Link href="/travel" className={activePath === '/travel' ? 'text-blue-500 underline' : ''}>
          Travel
        </Link>
      </nav>
    </>
  );
}
