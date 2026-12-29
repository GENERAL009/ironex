import type { Metadata } from 'next';
import { TeamFeature } from '@/features/team';

export const metadata: Metadata = {
  title: 'IRONEX — Our Team',
  description: 'Meet the expert team behind IRONEX metal processing excellence.',
};

export default function TeamPage() {
  return <TeamFeature />;
}
