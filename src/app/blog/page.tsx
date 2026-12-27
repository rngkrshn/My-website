import Link from 'next/link';
import styles from './paper.module.css';
import Mako from './Mako';

export const metadata = {
  title: 'Blog | Srirangan Krishnaswamy',
  description: 'Engineering notes from Srirangan Krishnaswamy on robotics, embedded systems and control.',
};

export default function Blog() {
  return (
    <main className={styles.sheet}>
      <div className={styles.frame}>
        <p className={styles.kicker}>Srirangan Krishnaswamy &nbsp; / &nbsp; Engineering notes</p>
        <h1 className={styles.title}>Blog</h1>
        <Link className={styles.entry} href="/blog/tether/">
          <div>
            <span className={styles.kicker}>27 Dec 2026 &nbsp; / &nbsp; Research proposal</span>
            <h2>Tether: Who gets to stop the robot?</h2>
            <p>What happens if I withdraw permission halfway through a step, while the AI keeps sending instructions?</p>
            <strong>Read the paper &nbsp; ↗</strong>
          </div>
          <Mako />
        </Link>
      </div>
    </main>
  );
}
