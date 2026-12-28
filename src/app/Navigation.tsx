'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const blog = usePathname().startsWith('/blog');
  return (
    <header className="top">
      <nav aria-label="Main">
        <Link href="/" aria-current={blog ? undefined : 'page'}>CV</Link>
        <Link href="/blog/" aria-current={blog ? 'page' : undefined}>Blog</Link>
      </nav>
      {blog ? <Link className="author" href="/">Srirangan Krishnaswamy</Link>
        : <a href="./resume.pdf">Résumé (PDF)</a>}
    </header>
  );
}
