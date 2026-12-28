'use client';

import "./globals.css";
import Link from "next/link";
import { ReactNode } from "react";
import { Space_Grotesk } from 'next/font/google';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={spaceGrotesk.className}>
      <body className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
        <header className="print:hidden fixed top-0 left-0 right-0 z-50 px-3 py-2 sm:p-4 bg-slate-900/80 backdrop-blur-sm border-b border-blue-500/30">
          <nav className="container mx-auto flex justify-between items-center gap-3">
            <div className="bg-blue-900/60 rounded-md px-3 sm:px-6 py-2 shadow-md border border-blue-500/30">
              <Link href="/" className="text-white text-xl sm:text-2xl font-bold">SRI</Link>
            </div>
            <div className="bg-blue-900/60 rounded-md px-3 sm:px-6 py-2 shadow-md border border-blue-500/30">
              <ul className="grid grid-cols-3 text-center gap-x-3 gap-y-1 text-xs sm:flex sm:gap-x-5 sm:text-base lg:gap-x-8 sm:items-center">
                <li>
                  <Link href="/#hero" className="text-white hover:text-blue-400 transition duration-300">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/#education" className="text-white hover:text-blue-400 transition duration-300">
                    Education
                  </Link>
                </li>
                <li>
                  <Link href="/#experience" className="text-white hover:text-blue-400 transition duration-300">
                    Experience
                  </Link>
                </li>
                <li>
                  <Link href="/#projects" className="text-white hover:text-blue-400 transition duration-300">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/blog/" className="text-white hover:text-blue-400 transition duration-300">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" className="text-white hover:text-blue-400 transition duration-300">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </header>
        <div className="min-h-screen p-5 bg-[var(--background)]">{children}</div>
      </body>
    </html>
  );
}
