import Link from 'next/link';

export const metadata = {
  title: 'Blog | Srirangan Krishnaswamy',
  description: 'Notes on robotics and engineering by Srirangan Krishnaswamy.',
};

export default function Blog() {
  return (
    <main className="blog">
      <h1>Blog</h1>
      <article>
        <time dateTime="2026-12-27">27 December 2026</time>
        <div>
          <h2><Link href="/blog/tether/">Tether: Who gets to stop the robot?</Link></h2>
          <p>If I revoke permission while Mako is still online, can its AI controller take one more step? A proposed experiment and an interactive model.</p>
        </div>
      </article>
    </main>
  );
}
