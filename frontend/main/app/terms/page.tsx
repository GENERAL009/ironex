import type { Metadata } from 'next';
import { TermsFeature } from '@/features/terms';

export const metadata: Metadata = {
  title: 'IRONEX — Terms of Service',
  description: 'Read the terms and conditions governing your use of IRONEX services and website.',
};

export default function TermsPage() {
  return <TermsFeature />;
}
