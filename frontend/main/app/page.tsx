import type { Metadata } from 'next';
import { HomeFeature } from '@/features/home';

export const metadata: Metadata = {
  title: 'IRONEX — Home',
  description: 'Leading metal processing company delivering innovative solutions and premium quality products.',
};

export default function HomePage() {
  return <HomeFeature />;
}
