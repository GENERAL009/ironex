import type { Metadata } from 'next';
import { CookiesFeature } from '@/features/cookies';

export const metadata: Metadata = {
  title: 'IRONEX — Cookie Policy',
  description: 'Understand how IRONEX uses cookies to improve your browsing experience.',
};

export default function CookiesPage() {
  return <CookiesFeature />;
}
