import type { Metadata } from 'next';
import { ContactFeature } from '@/features/contact';

export const metadata: Metadata = {
  title: 'IRONEX — Contact',
  description: 'Contact IRONEX today for a free consultation.',
};

export default function ContactPage() {
  return <ContactFeature />;
}
