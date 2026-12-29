'use client';

import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Filter, Grid3x3, List } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { cachedGet, getImageUrl } from '@/lib/api';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { useRouter } from 'next/navigation';

export function ProductsFeature() {
  const { language, t } = useLanguage();
  const router = useRouter();
  const langKey = language.toLowerCase() as 'en' | 'ru' | 'uz';
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [productsList, setProductsList] = useState<any[]>([]);
  const [apiCategories, setApiCategories] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      cachedGet('/products').catch(() => []),
      cachedGet('/product_categories').catch(() => []),
    ]).then(([prods, cats]) => {
      setProductsList(Array.isArray(prods) ? prods : []);
      setApiCategories(Array.isArray(cats) ? cats : []);
    }).finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  const products = productsList;

  const categorySlugs = ['all', ...apiCategories.map((c: any) => c.slug)];

  const getCategoryName = (slug: string): string => {
    if (slug === 'all') return t.productsPage?.categories?.all || 'All';
    const cat = apiCategories.find((c: any) => c.slug === slug);
    if (!cat) return slug.charAt(0).toUpperCase() + slug.slice(1);
    const name = cat.name;
    if (typeof name === 'object' && name) return name[langKey] || name.en || slug;
    return slug;
  };

  const filteredProducts =
    selectedCategory === 'all' ? products : products.filter((p: any) => p.category === selectedCategory);

  const getField = (obj: any, field: string): string => {
    if (!obj) return '';
    const flat = obj[`${field}_${langKey}`] || obj[`${field}_en`];
    if (flat) return flat;
    const nested = obj[field];
    if (typeof nested === 'string') return nested;
    if (typeof nested === 'object' && nested) return nested[langKey] || nested.en || '';
    return '';
  };

  return (
    <div className="relative pt-20">
      {/* Hero Section */}
      <section className="relative py-16 sm:py-24 md:py-32 bg-gradient-to-b from-black via-gray-900 to-gray-900 overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute top-10 right-4 sm:top-20 sm:right-20 w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96 rounded-full blur-2xl sm:blur-3xl"
          style={{ backgroundColor: 'rgba(250, 204, 21, 0.1)' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-block mb-4 sm:mb-6 px-4 sm:px-6 py-2 border border-yellow-400/50 rounded-full text-yellow-400 text-sm sm:text-base"
              style={{ backgroundColor: 'rgba(250, 204, 21, 0.2)' }}
            >
              {t.productsPage.hero.badge}
            </motion.div>
            <h1 className="text-white mb-4 sm:mb-6 px-4">{t.productsPage.hero.title}</h1>
            <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl mx-auto px-4">
              {t.productsPage.hero.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-gray-900 border-b border-white/10 sticky top-20 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="w-full md:w-auto">
              <div className="flex items-center gap-2 text-gray-400 mb-3 text-sm sm:text-base">
                <Filter className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Filter:</span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {categorySlugs.map((slug) => (
                  <motion.button
                    key={slug}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedCategory(slug)}
                    className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-all text-sm sm:text-base ${
                      selectedCategory === slug
                        ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black'
                        : 'bg-white/5 text-white hover:bg-white/10'
                    }`}
                  >
                    {getCategoryName(slug)}
                  </motion.button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 self-end md:self-auto">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-yellow-400 text-black' : 'bg-white/5 text-white hover:bg-white/10'}`}
              >
                <Grid3x3 className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-yellow-400 text-black' : 'bg-white/5 text-white hover:bg-white/10'}`}
              >
                <List className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid/List */}
      <section className="py-12 sm:py-16 md:py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6 sm:mb-8 text-gray-400 text-sm sm:text-base">
            Showing {filteredProducts.length} products
          </motion.div>

          <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8' : 'space-y-4 sm:space-y-6'}>
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                {viewMode === 'grid' ? (
                  <Card className="group overflow-hidden bg-gray-900 border-white/10 hover:border-yellow-400/50 transition-all flex flex-col h-full">
                    <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                      <motion.img
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.4 }}
                        src={getImageUrl(product.image) || product.image}
                        alt={getField(product, 'name')}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                      {product.featured && (
                        <Badge className="absolute top-4 left-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black border-0">
                          Featured
                        </Badge>
                      )}
                      <div className="absolute bottom-4 left-4 right-4 flex gap-2 flex-wrap">
                        {(Array.isArray(product.specs) ? product.specs : []).map((spec: string, specIndex: number) => (
                          <Badge key={specIndex} variant="outline" className="bg-black/50 backdrop-blur-sm text-white border-white/30">
                            {spec}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-white text-lg font-bold">{getField(product, 'name')}</h3>
                          <Badge variant="outline" className="text-yellow-400 border-yellow-400 shrink-0">
                            {getCategoryName(product.category)}
                          </Badge>
                        </div>
                        <p className="text-gray-400 mb-4 line-clamp-3">{getField(product, 'description')}</p>
                      </div>
                      <div className="flex items-center justify-end mt-auto pt-4 border-t border-white/5">
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button onClick={() => router.push('/contact')} size="sm" className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black font-medium">
                            Request Quote
                          </Button>
                        </motion.div>
                      </div>
                    </div>
                  </Card>
                ) : (
                  <Card className="group overflow-hidden bg-gray-900 border-white/10 hover:border-yellow-400/50 transition-all">
                    <div className="flex flex-col md:flex-row h-full">
                      <div className="relative md:w-80 h-64 md:h-auto flex-shrink-0 overflow-hidden">
                        <motion.img
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.4 }}
                          src={getImageUrl(product.image) || product.image}
                          alt={getField(product, 'name')}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                        {product.featured && (
                          <Badge className="absolute top-4 left-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black border-0">
                            Featured
                          </Badge>
                        )}
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-3">
                            <h3 className="text-white text-xl font-bold">{getField(product, 'name')}</h3>
                            <Badge variant="outline" className="text-yellow-400 border-yellow-400 shrink-0">
                              {getCategoryName(product.category)}
                            </Badge>
                          </div>
                          <p className="text-gray-400 mb-4 line-clamp-4">{getField(product, 'description')}</p>
                          <div className="flex gap-2 flex-wrap mb-6">
                            {(Array.isArray(product.specs) ? product.specs : []).map((spec: string, specIndex: number) => (
                              <Badge key={specIndex} variant="outline" className="text-white border-white/30">{spec}</Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center justify-end mt-auto pt-4 border-t border-white/5">
                          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Button onClick={() => router.push('/contact')} className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black font-bold">
                              Request Quote
                            </Button>
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </Card>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-white mb-6">{t.productsPage.cta.title}</h2>
            <p className="text-gray-400 text-xl mb-8">
              {t.productsPage.cta.description}
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button onClick={() => router.push('/contact')} size="lg" className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black px-8 py-6">
                {t.productsPage.cta.button}
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
