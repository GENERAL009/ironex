'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Zap, Shield, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { cachedGet, getImageUrl } from '@/lib/api';
import { useLanguage } from '@/lib/LanguageContext';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

export function ServicesFeature() {
  const router = useRouter();
  const { language, t } = useLanguage();
  const [services, setServices] = useState<any[]>([]);
  const [processes, setProcesses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const langKey = language.toLowerCase() as 'en' | 'ru' | 'uz';

  useEffect(() => {
    Promise.all([
      cachedGet('/services'),
      cachedGet('/processes')
    ]).then(([servicesRes, processesRes]) => {
      setServices(Array.isArray(servicesRes) ? servicesRes : []);
      setProcesses(Array.isArray(processesRes) ? processesRes : []);
    }).catch(err => {
      console.error('Failed to fetch services data:', err);
    }).finally(() => {
      setLoading(false);
    });
  }, []);

  const iconMap: Record<string, any> = { Zap, Shield, TrendingUp };

  if (loading) {
    return <LoadingSpinner />;
  }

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
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-block mb-6 px-6 py-2 border border-yellow-400/50 rounded-full text-yellow-400"
              style={{ backgroundColor: 'rgba(250, 204, 21, 0.2)' }}
            >
              {t.servicesPage.hero.badge}
            </motion.div>
            <h1 className="text-white mb-6">{t.servicesPage.hero.title}</h1>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">
              {t.servicesPage.hero.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      {services.map((service, index) => {
        const title = typeof service.title === 'string' ? service.title : (service.title?.[langKey] || service.title?.en || '');
        const tagline = typeof service.tagline === 'string' ? service.tagline : (service.tagline?.[langKey] || service.tagline?.en || '');
        const description = typeof service.description === 'string' ? service.description : (service.description?.[langKey] || service.description?.en || '');
        const imageUrl = service.image ? getImageUrl(service.image) : (service.image_url || 'https://images.unsplash.com/photo-1455165814004-1126a7199f9b?q=80&w=1080');
        const Icon = iconMap[service.icon] || Zap;
        const features = Array.isArray(service.features) ? service.features : (service.features?.[langKey] || service.features?.en || []);
        const specs = Array.isArray(service.specs) ? service.specs : [];

        return (
          <section
            key={service.id || index}
            className={`py-20 relative overflow-hidden ${index % 2 === 0 ? 'bg-gray-900' : 'bg-black'}`}
          >
            {index % 2 === 0 && <div className="absolute inset-0 bg-gradient-to-b from-yellow-400/5 to-transparent" />}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}>
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={index % 2 === 0 ? '' : 'lg:order-2'}
                >
                  <div className="relative group">
                    <motion.div whileHover={{ scale: 1.05 }} className="relative overflow-hidden rounded-2xl">
                      <img
                        src={imageUrl}
                        alt={title}
                        className="w-full h-[500px] object-cover rounded-2xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, type: 'spring' }}
                        className="absolute top-6 right-6 w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center shadow-xl"
                      >
                        <Icon className="w-10 h-10 text-black" />
                      </motion.div>
                    </motion.div>
  
                    <div className="absolute -bottom-6 left-6 right-6 grid grid-cols-3 gap-3">
                      {specs.map((spec: any, specIndex: number) => (
                        <motion.div
                          key={specIndex}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.4 + specIndex * 0.1 }}
                          whileHover={{ y: -5 }}
                        >
                        <Card className="p-3 bg-black/90 backdrop-blur-sm border-yellow-400/30 text-center">
                          <div className="text-yellow-400 text-xs mb-1">{typeof spec.label === 'string' ? spec.label : (spec.label?.[langKey] || spec.label?.en || '')}</div>
                          <div className="text-white text-sm">{spec.value}</div>
                        </Card>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
  
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={index % 2 === 0 ? '' : 'lg:order-1'}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    className="inline-block mb-4 px-6 py-2 border border-yellow-400/50 rounded-full text-yellow-400"
                    style={{ backgroundColor: 'rgba(250, 204, 21, 0.2)' }}
                  >
                    Service {String(index + 1).padStart(2, '0')}
                  </motion.div>
                  <h2 className="text-white mb-3">{title}</h2>
                  <p className="text-yellow-400 mb-6">{tagline}</p>
                  <p className="text-gray-400 mb-8 text-lg">{description}</p>
  
                  <div className="space-y-3 mb-8">
                    {features.map((feature: string, featureIndex: number) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: featureIndex * 0.05 }}
                        whileHover={{ x: 10 }}
                        className="flex items-center gap-3"
                      >
                        <CheckCircle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
  
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      onClick={() => router.push('/contact')}
                      className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black"
                    >
                      {t.home?.cta?.contact || 'Request Quote'}
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Process Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-white mb-4">{t.servicesPage.process.title}</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              {t.servicesPage.process.description}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {processes.map((step: any, index: number) => {
              const num = step.step !== undefined ? (Number(step.step) < 10 ? `0${step.step}` : step.step) : (step.number || `0${index + 1}`);
              const title = typeof step.title === 'string' ? step.title : (step.title?.[langKey] || step.title?.en || '');
              const description = typeof step.description === 'string' ? step.description : (step.description?.[langKey] || step.description?.en || '');

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                >
                <Card className="p-8 bg-black border-white/10 hover:border-yellow-400/50 transition-all h-full relative overflow-hidden">
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 0.1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                    className="absolute top-0 right-0 text-yellow-400 text-9xl"
                  >
                    {num}
                  </motion.div>
                  <div className="relative z-10">
                    <div className="text-yellow-400 mb-4">{num}</div>
                    <h3 className="text-white mb-3">{title}</h3>
                    <p className="text-gray-400">{description}</p>
                  </div>
                </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 relative overflow-hidden">
        <motion.div
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-black mb-6">{t.servicesPage.cta.title}</h2>
            <p className="text-black/80 text-xl mb-8">{t.servicesPage.cta.description}</p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => router.push('/contact')}
                size="lg"
                className="bg-black hover:bg-gray-900 text-yellow-400 px-8 py-6"
              >
                {t.servicesPage.cta.button}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
