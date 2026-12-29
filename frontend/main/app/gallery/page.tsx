import type { Metadata } from 'next';
import { GalleryFeature } from '@/features/gallery';

export const metadata: Metadata = {
  title: 'IRONEX — Gallery',
  description: 'Explore our portfolio of completed projects.',
};

export default function GalleryPage() {
  return <GalleryFeature />;
}
