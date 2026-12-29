'use client';

import { motion } from 'motion/react';
import { Award, Target, Users, TrendingUp, CheckCircle, Shield } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useLanguage } from '@/lib/LanguageContext';
import { useState, useEffect } from 'react';
import { cachedGet } from '@/lib/api';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

const iconMap: Record<string, any> = {
  Target,
  Award,
  Users,
  TrendingUp,
  CheckCircle,
  Shield,
};

export function AboutFeature() {
  const { language, t } = useLanguage();
  const [settings, setSettings] = useState<any>({});
  const [missions, setMissions] = useState<any[]>([]);
  const [journeys, setJourneys] = useState<any[]>([]);
  const [aboutValues, setAboutValues] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      cachedGet('/settings'),
      cachedGet('/about_mission'),
      cachedGet('/about_journey'),
      cachedGet('/about_values')
    ]).then(([settingsRes, missionsRes, journeysRes, valuesRes]) => {
      setSettings(settingsRes || {});
      setMissions(Array.isArray(missionsRes) ? missionsRes : []);
      setJourneys(Array.isArray(journeysRes) ? journeysRes : []);
      setAboutValues(Array.isArray(valuesRes) ? valuesRes : []);
    }).catch(err => {
      console.error('Failed to fetch about data:', err);
    }).finally(() => {
      setIsLoading(false);
    });
  }, []);

  const langKey = language.toLowerCase() as 'en' | 'ru' | 'uz';

  const getField = (obj: any, field: string, isAlt = false) => {
    if (!obj) return '';
    if (typeof obj[field] === 'string' && obj[field].trim() !== '') return obj[field];
    
    // Try nested first
    const nestedObj = obj[field];
    if (nestedObj && typeof nestedObj === 'object') {
      const val = nestedObj[langKey] || nestedObj.en || nestedObj.ru || nestedObj.uz;
      if (val && typeof val === 'string') return val;
      if (Array.isArray(val)) return val.join(', ');
    }

    // Try flat fields
    const flat = obj[`${field}_${langKey}`] || obj[`${field}_en`] || obj[`${field}_ru`] || obj[`${field}_uz`];
    if (flat && typeof flat === 'string') return flat;

    // Try other fields if description is missing (only once)
    if (!isAlt && (field === 'description' || field === 'text')) {
      return getField(obj, field === 'description' ? 'text' : 'description', true);
    }
    return '';
  };

  const heroBadge = t.about.badge;
  const heroTitle = t.about.title;
  const heroDescription = t.about.description;

  const missionTitle = getField(settings.mission, 'title') || '';
  const missionDescription = getField(settings.mission, 'description') || '';
  const visionTitle = getField(settings.vision, 'title') || '';
  const visionDescription = getField(settings.vision, 'description') || '';

  const certificationsTitle = getField(settings.about_certifications, 'title') || '';
  const certificationsDescription = getField(settings.about_certifications, 'description') || '';

  const displayStatistics = settings.statistics || [];

  if (isLoading) {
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
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-block mb-6 px-6 py-2 border border-yellow-400/50 rounded-full text-yellow-400"
              style={{ backgroundColor: 'rgba(250, 204, 21, 0.2)' }}
            >
              {heroBadge}
            </motion.div>
            <h1 className="text-white mb-6">{heroTitle}</h1>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">{heroDescription}</p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12">
            {missions.map((mission, index) => {
              const IconComp = iconMap[mission.icon] || Target;
              const title = getField(mission, 'title') || mission.title_en || '';
              const desc = getField(mission, 'text') || mission.text_en || '';
              
              return (
                <motion.div 
                  key={mission.id || index} 
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }} 
                  whileInView={{ opacity: 1, x: 0 }} 
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                  className="h-full"
                >
                  <Card className="p-8 bg-gradient-to-br from-yellow-400/10 to-transparent border-yellow-400/30 hover:border-yellow-400/60 hover:shadow-[0_0_30px_rgba(250,204,21,0.15)] transition-all duration-300 h-full group">
                    <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center mb-6 shadow-lg transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12">
                      <IconComp className="w-8 h-8 text-black" />
                    </div>
                    <h2 className="text-white mb-4">{title}</h2>
                    <p className="text-gray-400 text-lg">{desc}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-12 sm:py-16 md:py-20 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-400/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-white mb-4">{t.about.journey.title}</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              {t.about.journey.description}
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-yellow-400 via-yellow-500 to-yellow-400 hidden lg:block" />
            <div className="space-y-12">
              {journeys
                .sort((a, b) => (parseInt(a.year) || 0) - (parseInt(b.year) || 0))
                .map((achievement, index) => {
                  const year = achievement.year || '';
                  const title = getField(achievement, 'title') || '';
                  const desc = getField(achievement, 'text') || '';

                return (
                  <motion.div
                    key={achievement.id || index}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} flex-col gap-8`}
                  >
                    <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:text-right lg:pr-12' : 'lg:text-left lg:pl-12'}`}>
                      <motion.div whileHover={{ scale: 1.02 }} className="inline-block">
                        <Card className="p-6 bg-gray-900 border-yellow-400/30 hover:border-yellow-400/50 transition-all text-left lg:text-inherit">
                          <div className="text-yellow-400 mb-2 font-bold">{year}</div>
                          <h3 className="text-white mb-2">{title}</h3>
                          <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
                        </Card>
                      </motion.div>
                    </div>
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full border-4 border-black hidden lg:block"
                    />
                    <div className="lg:w-1/2" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-white mb-4">{t.about.values.title}</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              {t.about.values.description}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {aboutValues.map((value, index) => {
              const IconComponent = iconMap[value.icon] || Target;
              const title = getField(value, 'title') || value.title_en || '';
              const desc = getField(value, 'description') || value.description_en || '';

              return (
                <motion.div
                  key={value.id || index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                >
                  <Card className="p-8 bg-black border-white/10 hover:border-yellow-400/50 transition-all h-full text-center">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center mx-auto mb-6"
                    >
                      <IconComponent className="w-8 h-8 text-black" />
                    </motion.div>
                    <h3 className="text-white mb-3">{title}</h3>
                    <p className="text-gray-400">{desc}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-12 sm:py-16 md:py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                className="inline-block mb-6 px-6 py-2 border border-yellow-400/50 rounded-full text-yellow-400"
                style={{ backgroundColor: 'rgba(250, 204, 21, 0.2)' }}
              >
                {t.about.certifications.badge}
              </motion.div>
              <h2 className="text-white mb-6">{t.about.certifications.title}</h2>
              <p className="text-gray-400 mb-8">{t.about.certifications.description}</p>
              <div className="grid grid-cols-1 gap-4">
                {(settings.about_certifications?.items?.length > 0 ? settings.about_certifications.items : t.about.certifications.list).map((cert: any, index: number) => {
                  const certText = typeof cert === 'string' ? cert : (cert[langKey] || cert.en || '');
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ x: 10 }}
                      className="flex items-center gap-4 p-4 bg-gray-900 rounded-lg border border-yellow-400/20 hover:border-yellow-400/50 transition-all"
                    >
                      <CheckCircle className="w-6 h-6 text-yellow-400 flex-shrink-0" />
                      <span className="text-white">{certText}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 rounded-3xl blur-3xl"
                style={{ backgroundColor: 'rgba(250, 204, 21, 0.1)' }}
              />
              <img
                src={settings.about_certifications?.image ? `${process.env.NEXT_PUBLIC_BACKEND_URL || 'https://ironex.uz'}${settings.about_certifications.image}` : "https://images.unsplash.com/photo-1629728849536-02e9fe984513?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMHByb2Nlc3NpbmclMjBmYWN0b3J5fGVufDF8fHx8MTc2MjQ0OTYxMnww&ixlib=rb-4.1.0&q=80&w=1080"}
                alt="Factory"
                className="relative rounded-2xl shadow-2xl w-full h-auto"
              />
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl p-6 shadow-xl">
                <div className="text-black text-3xl mb-1">{settings.about_certifications?.project_label_count || '2500+'}</div>
                <div className="text-black/80">Projects Completed</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-16 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {(settings.about_stats || []).map((stat: any, index: number) => {
              const label = typeof stat.label === 'string' ? stat.label : (stat.label?.[langKey] || stat.label?.en || '');
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-black text-4xl md:text-5xl mb-2">{stat.value}</div>
                  <div className="text-black/80">{label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
