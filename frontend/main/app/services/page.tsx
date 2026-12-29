import type { Metadata } from 'next';
import { ServicesFeature } from '@/features/services';

export const metadata: Metadata = {
  title: 'IRONEX — Services',
  description: 'Comprehensive metal processing solutions from precision cutting to custom fabrication and finishing.',
};

export default function ServicesPage() {
  return <ServicesFeature />;
}
