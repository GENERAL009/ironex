import type { Metadata } from 'next';
import { CareersFeature } from '@/features/careers';

export const metadata: Metadata = {
  title: 'IRONEX — Careers',
  description: 'Join our team and build your career in metal processing industry.',
};

export default function CareersPage() {
  return <CareersFeature />;
}
