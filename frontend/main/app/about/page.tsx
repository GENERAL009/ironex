import type { Metadata } from 'next';
import { AboutFeature } from '@/features/about';

export const metadata: Metadata = {
  title: 'IRONEX — About Us',
  description: 'A legacy of innovation, quality, and dedication to transforming raw materials into precision-engineered solutions.',
};

export default function AboutPage() {
  return <AboutFeature />;
}
