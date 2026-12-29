import type { Metadata } from 'next';
import { ProductsFeature } from '@/features/products';

export const metadata: Metadata = {
  title: 'IRONEX — Products',
  description: 'Browse our extensive range of high-quality metal products and solutions.',
};

export default function ProductsPage() {
  return <ProductsFeature />;
}
