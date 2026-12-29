'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from '@/components/ui/card';
import { X, ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cachedGet, getImageUrl } from '@/lib/api';
import { useLanguage } from '@/lib/LanguageContext';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

export const GalleryFeature = React.memo(function GalleryFeature() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const { language, t } = useLanguage();
  
  const [galleryList, setGalleryList] = useState<any[]>([]);
  const [testimonialsList, setTestimonialsList] = useState<any[]>([]);
  const [statsList, setStatsList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const getField = (obj: any, field: string) => {
    if (!obj) return '';
    const langKey = language?.toLowerCase() || 'en';
    const flat = obj[`${field}_${langKey}`] || obj[`${field}_en`];
    if (flat) return typeof flat === 'object' ? (flat[langKey] || flat.en || JSON.stringify(flat)) : flat;
    const nested = obj[field];
    if (typeof nested === 'string') return nested;
    if (typeof nested === 'number') return String(nested);
    if (typeof nested === 'object' && nested !== null) return nested[langKey] || nested.en || '';
    return '';
  };

  const safe = (val: any): string => {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string') return val;
    if (typeof val === 'number') return String(val);
    if (typeof val === 'object') {
      const langKey = language?.toLowerCase() || 'en';
      return val[langKey] || val.en || val.ru || val.uz || '';
    }
    return String(val);
  };

  useEffect(() => {
    Promise.all([
      cachedGet('/gallery'),
      cachedGet('/testimonials'),
      cachedGet('/settings')
    ]).then(([galleryRes, testimonialsRes, settingsRes]: any) => {
      setGalleryList(Array.isArray(galleryRes) ? galleryRes : []);
      setTestimonialsList(Array.isArray(testimonialsRes) ? testimonialsRes : []);
      setStatsList(Array.isArray(settingsRes?.gallery_stats) ? settingsRes.gallery_stats : []);
    }).catch(() => {}).finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  const galleryImages = galleryList;
  const testimonials = testimonialsList;
  const stats = statsList;

  const parseStat = (statItem: string | any) => {
    if (typeof statItem === 'object') return statItem;
    if (typeof statItem === 'string') {
      const parts = statItem.split(' ');
      const value = parts[0];
      const label = parts.slice(1).join(' ');
      return { value, label };
    }
    return { value: '', label: '' };
  };

  const handlePrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1);
    }
  };

  const handleNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === galleryImages.length - 1 ? 0 : selectedImage + 1);
    }
  };

  return (
    <div className="relative pt-20">
      {/* Hero Section */}
      <section className="relative py-16 sm:py-24 md:py-32 bg-gradient-to-b from-black via-gray-900 to-gray-900 overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute top-20 right-20 w-96 h-96 rounded-full blur-3xl"
          style={{ backgroundColor: 'rgba(250, 204, 21, 0.1)' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }} className="inline-block mb-6 px-6 py-2 border border-yellow-400/50 rounded-full text-yellow-400" style={{ backgroundColor: 'rgba(250, 204, 21, 0.2)' }}>
              {t.galleryPage.hero.badge}
            </motion.div>
            <h1 className="text-white mb-6">{t.galleryPage.hero.title}</h1>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">{t.galleryPage.hero.description}</p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 sm:py-16 md:py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.id || index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedImage(index)}
                className="cursor-pointer group relative overflow-hidden rounded-lg aspect-square"
              >
                <img src={getImageUrl(image.src) || image.src} alt={getField(image, 'title')} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <div className="text-yellow-400 text-sm mb-1">{getField(image, 'category')}</div>
                  <h3 className="text-white">{getField(image, 'title')}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.button whileHover={{ scale: 1.1, rotate: 90 }} whileTap={{ scale: 0.9 }} onClick={() => setSelectedImage(null)} className="absolute top-4 right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors">
              <X className="w-6 h-6" />
            </motion.button>
            <motion.button whileHover={{ scale: 1.1, x: -5 }} whileTap={{ scale: 0.9 }} onClick={(e) => { e.stopPropagation(); handlePrevious(); }} className="absolute left-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors">
              <ChevronLeft className="w-6 h-6" />
            </motion.button>
            <motion.button whileHover={{ scale: 1.1, x: 5 }} whileTap={{ scale: 0.9 }} onClick={(e) => { e.stopPropagation(); handleNext(); }} className="absolute right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors">
              <ChevronRight className="w-6 h-6" />
            </motion.button>
            <motion.div initial={{ scale: 0.8, y: 50 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.8, y: 50 }} onClick={(e) => e.stopPropagation()} className="max-w-6xl w-full">
              <img src={getImageUrl(galleryImages[selectedImage].src) || galleryImages[selectedImage].src} alt={getField(galleryImages[selectedImage], 'title')} className="w-full h-auto max-h-[70vh] object-contain rounded-lg mb-4" />
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                <div className="text-yellow-400 mb-2">{getField(galleryImages[selectedImage], 'category')}</div>
                <h2 className="text-white mb-2">{getField(galleryImages[selectedImage], 'title')}</h2>
                <p className="text-gray-400">{getField(galleryImages[selectedImage], 'description')}</p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Testimonials Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-white mb-4">{t.galleryPage.testimonials.title}</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">{t.galleryPage.testimonials.description}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} whileHover={{ y: -10 }}>
                <Card className="p-8 bg-black border-white/10 hover:border-yellow-400/50 transition-all h-full relative">
                  <Quote className="absolute top-4 right-4 w-12 h-12 text-yellow-400/20" />
                  <div className="flex gap-1 mb-4">
                    {[...Array(Number(safe(testimonial.rating)) || 5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-6 relative z-10">{getField(testimonial, 'text')}</p>
                  <div className="flex items-center gap-4">
                    <Avatar className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500">
                      <AvatarFallback className="text-black">
                        {getField(testimonial, 'name') ? getField(testimonial, 'name').split(' ').map((n: string) => n[0]).join('') : 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-white">{getField(testimonial, 'name')}</div>
                      <div className="text-gray-400 text-sm">{getField(testimonial, 'role')}</div>
                      <div className="text-yellow-400 text-sm">{getField(testimonial, 'company')}</div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((item, index) => {
              const stat = parseStat(item);
              return (
                <motion.div key={index} initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                  <div className="text-black text-4xl md:text-5xl mb-2">{safe(stat.value)}</div>
                  <div className="text-black/80">{safe(stat.label)}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
});
