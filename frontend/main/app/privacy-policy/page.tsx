import type { Metadata } from 'next';
import { PrivacyPolicyFeature } from '@/features/privacy-policy';

export const metadata: Metadata = {
  title: 'IRONEX — Privacy Policy',
  description: 'Learn how IRONEX collects, uses, and protects your personal information.',
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyFeature />;
}
