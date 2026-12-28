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
      <article>
        <time dateTime="2026-10-16">16 October 2026</time>
        <div>
          <h2><a href="https://ajosr.org/papers/volume-4/issue-5/analytical-and-experimental-evaluation-of-hybrid-permanent-magnet-support-versus-conventional-mechanical-guidance-in-a-small-scale-transportation-system/">Hybrid maglev: What if we keep the wheels?</a></h2>
          <p>I tested two model vehicles of equal mass. The one with magnetic lift crossed the track in 15.3% less time on average and stayed on when I turned the track upside down.</p>
          <p>Published in the <cite>American Journal of Student Research</cite>.</p>
        </div>
      </article>
    </main>
  );
}
