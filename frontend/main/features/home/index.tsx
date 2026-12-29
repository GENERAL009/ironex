'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, CheckCircle, TrendingUp, Shield, Zap, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import React, { useRef, useState, useEffect, useMemo } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { useRouter } from 'next/navigation';
import { cachedGet, getImageUrl } from '@/lib/api';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

const iconMap: Record<string, any> = {
  Zap,
  Shield,
  TrendingUp,
  Award,
  CheckCircle,
};

const LANG_KEYS = ['en', 'ru', 'uz'] as const;

const staticAbout = {
  badge: {
    en: "About Ironex",
    ru: "Об Ironex",
    uz: "Ironex haqida"
  },
  title: {
    en: "A company that has been creating leading quality in metal processing since 2013.",
    ru: "Компания, которая с 2013 года создает ведущие стандарты качества в обработке металла.",
    uz: "2013 yildan beri metallni qayta ishlashda yetakchi sifatni yaratib kelayotgan kompaniya."
  },
  description: {
    en: "With more than 10 years of experience, Ironex is today considered one of the strong participants in metal processing in Europe. Our work is driven by the principles of innovation, quality, and customer satisfaction.",
    ru: "Обладая более чем 10-летним опытом, Ironex сегодня считается одним из сильных участников в сфере обработки металла в Европе. Наша работа основана на принципах инноваций, качества и удовлетворенности клиентов.",
    uz: "10 yildan ortiq tajriba bilan, Ironex bugungi kunda Yevropada metallni qayta ishlash sohasida kuchli ishtirokchilardan biri hisoblanadi. Bizning ishimiz innovatsiya, sifat va mijozlar mamnunligi tamoyillari bilan boshqariladi."
  },
  features: {
    en: [
      "ISO 9001:2015 Certified",
      "Advanced CNC Technology",
      "12/6 customer support",
      "Individual customer approach",
      "Quality Inspection",
      "Order-specific solutions"
    ],
    ru: [
      "Сертификат ISO 9001:2015",
      "Передовые ЧПУ технологии",
      "Поддержка 12/6",
      "Индивидуальный подход к клиенту",
      "Контроль качества",
      "Решения под заказ"
    ],
    uz: [
      "ISO 9001:2015 sertifikatlangan",
      "Ilg'or CNC texnologiyasi",
      "12/6 mijozlarni qo'llab-quvvatlash",
      "Mijozga individual yondashuv",
      "Sifat nazorati",
      "Buyurtmaga moslashtirilgan yechimlar"
    ]
  },
  discover_story: {
    en: "Discover Our Story",
    ru: "Узнать нашу историю",
    uz: "Bizning hikoyamiz"
  }
};

export const HomeFeature = React.memo(function HomeFeature() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { t, language } = useLanguage();
  const router = useRouter();
  const [settings, setSettings] = useState<any>(null);
  const [services, setServices] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      cachedGet('/settings'),
      cachedGet('/services')
    ]).then(([settingsRes, servicesRes]) => {
      setSettings(settingsRes);
      setServices(Array.isArray(servicesRes) ? servicesRes : []);
    }).catch(err => console.error('Failed to fetch home data:', err))
    .finally(() => setIsLoading(false));
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const langKey = language.toLowerCase() as 'en' | 'ru' | 'uz';

  const homeAbout = settings?.home_about_section || {};
  
  const aboutBadge = (typeof homeAbout.badge === 'string' ? homeAbout.badge : (homeAbout.badge?.[langKey] || homeAbout.badge?.en)) || staticAbout.badge[langKey] || staticAbout.badge.en;
  const aboutTitle = (typeof homeAbout.title === 'string' ? homeAbout.title : (homeAbout.title?.[langKey] || homeAbout.title?.en)) || staticAbout.title[langKey] || staticAbout.title.en;
  const aboutDescription = (typeof homeAbout.description === 'string' ? homeAbout.description : (homeAbout.description?.[langKey] || homeAbout.description?.en)) || staticAbout.description[langKey] || staticAbout.description.en;
  
  const apiFeatures = homeAbout.features?.[langKey] || homeAbout.features?.en || homeAbout.features;
  const aboutFeatures = Array.isArray(apiFeatures) ? apiFeatures : (staticAbout.features[langKey] || staticAbout.features.en);
  
  const aboutImage1 = homeAbout.image_1 ? getImageUrl(homeAbout.image_1) : "https://images.unsplash.com/photo-1759159091728-e2c87b9d9315?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwbWFjaGluZXJ5JTIwZXF1aXBtZW50fGVufDF8fHx8MTc2MjQ0MTMyMHww&ixlib=rb-4.1.0&q=80&w=1080";
  const aboutImage2 = homeAbout.image_2 ? getImageUrl(homeAbout.image_2) : "https://images.unsplash.com/photo-1716126825412-c6c24bfb26e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmYWN0b3J5JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzYyNDIzNTU4fDA&ixlib=rb-4.1.0&q=80&w=1080";
  
  const aboutButtonText = staticAbout.discover_story[langKey] || staticAbout.discover_story.en;

  return (
    <div ref={containerRef} className="relative overflow-hidden">
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <>
      {/* Hero Section */}
      <section className="relative min-h-screen h-screen flex items-center justify-center overflow-hidden pt-20 sm:pt-0">
        <motion.div style={{ y }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black" />
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          >
            <source src="/videos/ironx_vedio.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />
        </motion.div>

        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-10 right-4 sm:top-20 sm:right-20 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full blur-2xl sm:blur-3xl"
          style={{ backgroundColor: 'rgba(250, 204, 21, 0.1)' }}
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], rotate: [360, 180, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-10 left-4 sm:bottom-20 sm:left-20 w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96 rounded-full blur-2xl sm:blur-3xl"
          style={{ backgroundColor: 'rgba(234, 179, 8, 0.1)' }}
        />

        <motion.div
          style={{ opacity }}
          className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-block mb-4 sm:mb-6 px-4 sm:px-6 py-2 border border-yellow-400/50 rounded-full text-yellow-400 text-sm sm:text-base"
              style={{ backgroundColor: 'rgba(250, 204, 21, 0.2)' }}
            >
              {t.home.badge}
            </motion.div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-white mb-4 sm:mb-6"
          >
            <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl mb-1 sm:mb-1">
              {t.home.heroTitle1}
            </span>
            <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent py-4">
              {t.home.heroTitle2}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-gray-300 text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-12 max-w-3xl mx-auto px-4"
          >
            {t.home.heroDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
              <Button
                onClick={() => router.push('/contact')}
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black px-6 sm:px-8 py-4 sm:py-6 text-sm sm:text-base"
              >
                {t.home.getStarted}
                <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
              <Button
                onClick={() => router.push('/services')}
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-white/20 text-white bg-white/5 backdrop-blur-md hover:bg-white/10 hover:border-yellow-400/50 hover:text-yellow-400 px-6 sm:px-8 py-4 sm:py-6 text-sm sm:text-base transition-all duration-300"
              >
                {t.home.ourServices}
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="hidden sm:block absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-white/50 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {(settings?.home_stats || []).map((stat: any, index: number) => {
              const label = typeof stat.label === 'string' 
                ? stat.label 
                : (stat.label?.[langKey] || stat.label?.en || '');
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.2, type: 'spring' }}
                    className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent mb-1 sm:mb-2"
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-gray-400 text-xs sm:text-sm md:text-base">{label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-400/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12 md:mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="inline-block mb-3 sm:mb-4 px-4 sm:px-6 py-2 border border-yellow-400/50 rounded-full text-yellow-400 text-sm sm:text-base"
              style={{ backgroundColor: 'rgba(250, 204, 21, 0.2)' }}
            >
              {t.home.servicesSection.badge}
            </motion.div>
            <h2 className="text-white mb-3 sm:mb-4 px-4">{t.home.servicesSection.title}</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base px-4">
              {t.home.servicesSection.description}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, index) => {
              const ServiceIcon = iconMap[service.icon] || Zap;
              const title = typeof service.title === 'string' ? service.title : (service.title?.[langKey] || service.title?.en || '');
              const description = typeof service.description === 'string' ? service.description : (service.description?.[langKey] || service.description?.en || '');
              const imageUrl = service.image ? getImageUrl(service.image) : (service.image_url || 'https://images.unsplash.com/photo-1455165814004-1126a7199f9b?q=80&w=1080');
              
              return (
                <motion.div
                  key={service.id || index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="h-full"
                >
                  <Card className="group relative overflow-hidden bg-black border-white/10 hover:border-yellow-400/50 transition-all duration-300 h-full flex flex-col">
                    <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                      <motion.img
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.4 }}
                        src={imageUrl}
                        alt={title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="absolute top-3 right-3 sm:top-4 sm:right-4 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg sm:rounded-xl flex items-center justify-center"
                      >
                        <ServiceIcon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-black" />
                      </motion.div>
                    </div>
                    <div className="p-4 sm:p-5 md:p-6 flex flex-col flex-1">
                      <h3 className="text-white mb-2 sm:mb-3 text-lg sm:text-xl">{title}</h3>
                      <p className="text-gray-400 mb-3 sm:mb-4 text-sm sm:text-base line-clamp-2 flex-1">{description}</p>
                      <motion.button
                        onClick={() => router.push('/services')}
                        whileHover={{ x: 5 }}
                        className="text-yellow-400 flex items-center gap-2 group-hover:gap-4 transition-all text-sm sm:text-base"
                      >
                        {t.home.servicesSection.learnMore}
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Company Intro Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-8 lg:mb-0"
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                className="inline-block mb-3 sm:mb-4 px-4 sm:px-6 py-2 border border-yellow-400/50 rounded-full text-yellow-400 text-sm sm:text-base"
                style={{ backgroundColor: 'rgba(250, 204, 21, 0.2)' }}
              >
                {aboutBadge}
              </motion.div>
              <h2 className="text-white mb-4 sm:mb-6">{aboutTitle}</h2>
              <p className="text-gray-400 mb-4 sm:mb-6 text-sm sm:text-base">{aboutDescription}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
                {aboutFeatures.map((feature: string, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-2 sm:gap-3"
                  >
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 flex-shrink-0" />
                    <span className="text-gray-300 text-sm sm:text-base">{feature}</span>
                  </motion.div>
                ))}
              </div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto inline-block">
                <Button
                  onClick={() => router.push('/about')}
                  className="w-full sm:w-auto bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black"
                >
                  {aboutButtonText}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  src={aboutImage1}
                  alt={aboutTitle}
                  className="w-full h-48 sm:h-56 md:h-64 object-cover rounded-lg"
                />
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  src={aboutImage2}
                  alt={aboutTitle}
                  className="w-full h-48 sm:h-56 md:h-64 object-cover rounded-lg mt-4 sm:mt-6 md:mt-8"
                />
              </div>
            </motion.div>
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Award className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto mb-4 sm:mb-6 text-black" />
            <h2 className="text-black mb-4 sm:mb-6 px-4">{t.home.cta.title}</h2>
            <p className="text-black/80 text-base sm:text-lg md:text-xl mb-6 sm:mb-8 px-4">{t.home.cta.description}</p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto inline-block px-4">
              <Button
                onClick={() => router.push('/contact')}
                size="lg"
                className="w-full sm:w-auto bg-black hover:bg-gray-900 text-yellow-400 px-6 sm:px-8 py-4 sm:py-6 text-sm sm:text-base"
              >
                {t.home.cta.contact}
                <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
        </>
      )}
    </div>
  );
});
