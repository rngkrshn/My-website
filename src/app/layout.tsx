import Traffic from './Traffic';
import type { Metadata } from 'next';
import Navigation from './Navigation';
import './globals.css';

export const metadata: Metadata = {
  title: 'Srirangan Krishnaswamy',
  description: 'Srirangan Krishnaswamy, a student at Skyline High School in Sammamish, Washington. Robotics, engineering projects and writing.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body id="top">
        <Navigation />
        {children}
        <Traffic />
      </body>
    </html>
  );
}
