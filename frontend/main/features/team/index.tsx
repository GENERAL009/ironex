'use client';

import { motion } from 'motion/react';
import { Card } from '@/components/ui/card';
import { Linkedin, Mail } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { getTranslation } from '@/lib/translations-full';
import { cachedGet, getImageUrl } from '@/lib/api';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

export function TeamFeature() {
  const [hoveredMember, setHoveredMember] = useState<number | null>(null);
  const [teamList, setTeamList] = useState<any[]>([]);
  const [statsList, setStatsList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { language } = useLanguage();
  const t = getTranslation(language);

  useEffect(() => {
    Promise.all([
      cachedGet('/team'),
      cachedGet('/stats')
    ]).then(([teamRes, statsRes]) => {
      setTeamList(Array.isArray(teamRes) ? teamRes : []);
      setStatsList(Array.isArray(statsRes) ? statsRes : []);
    }).catch(() => {}).finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  const teamMembers = teamList;
  const stats = statsList;

  const getField = (obj: any, field: string) => {
    if (!obj) return '';
    const langKey = language.toLowerCase();
    const flat = obj[`${field}_${langKey}`] || obj[`${field}_en`];
    if (flat) return flat;
    const nested = obj[field];
    if (typeof nested === 'string') return nested;
    if (typeof nested === 'object' && nested !== null) return nested[langKey] || nested.en || '';
    return '';
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-b from-black via-gray-900 to-gray-900 overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute top-20 right-20 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl"
        />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-block mb-6 px-6 py-2 bg-yellow-400/20 border border-yellow-400/50 rounded-full text-yellow-400"
            >
              {t.teamPage.hero.badge}
            </motion.div>
            <h1 className="text-white mb-6">{t.teamPage.hero.title}</h1>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">{t.teamPage.hero.description}</p>
          </motion.div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                onHoverStart={() => setHoveredMember(index)}
                onHoverEnd={() => setHoveredMember(null)}
              >
                <Card className="group relative overflow-hidden bg-gray-900 border-white/10 hover:border-yellow-400/50 transition-all h-full">
                  <div className="relative h-80 overflow-hidden">
                    <motion.img
                      animate={{ scale: hoveredMember === index ? 1.1 : 1 }}
                      transition={{ duration: 0.4 }}
                      src={getImageUrl(member.image) || member.image}
                      alt={getField(member, 'name')}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />

                    {/* Hover overlay — bio va achievements */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredMember === index ? 1 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="absolute inset-0 z-10 bg-black/90 backdrop-blur-sm px-6 pt-20 pb-24 flex flex-col justify-start overflow-hidden"
                    >
                      <p className="text-gray-300 mb-4 text-sm leading-relaxed line-clamp-4">{getField(member, 'bio')}</p>
                      <div className="space-y-2">
                        {(Array.isArray(member.achievements) ? member.achievements : []).map((achievement: string, achIndex: number) => (
                          <motion.div
                            key={achIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: hoveredMember === index ? 1 : 0, x: hoveredMember === index ? 0 : -20 }}
                            transition={{ delay: achIndex * 0.08 }}
                            className="flex items-center gap-2"
                          >
                            <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full flex-shrink-0" />
                            <span className="text-sm text-gray-400">{achievement}</span>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>

                    {/* Ism va lavozim — har doim ko'rinadi, overlay ustida */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                      <h3 className="text-white mb-1">{getField(member, 'name')}</h3>
                      <p className="text-yellow-400">{getField(member, 'position')}</p>
                    </div>

                    {/* Social links — overlay ustida, z-10 */}
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: hoveredMember === index ? 1 : 0, y: hoveredMember === index ? 0 : -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-4 right-4 flex gap-2 z-10"
                    >
                      <motion.a
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.9 }}
                        href={member.linkedin_url || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-yellow-400 hover:bg-yellow-500 rounded-lg flex items-center justify-center transition-colors"
                      >
                        <Linkedin className="w-5 h-5 text-black" />
                      </motion.a>
                      <motion.a
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.9 }}
                        href={member.email ? `mailto:${member.email}` : '#'}
                        className="w-10 h-10 bg-yellow-400 hover:bg-yellow-500 rounded-lg flex items-center justify-center transition-colors"
                      >
                        <Mail className="w-5 h-5 text-black" />
                      </motion.a>
                    </motion.div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-white mb-4">{t.teamPage.whyChoose.title}</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">{t.teamPage.whyChoose.description}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.id || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Card className="p-8 bg-black border-white/10 hover:border-yellow-400/50 transition-all text-center h-full">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.2, type: 'spring' }}
                    className="text-5xl bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent mb-3"
                  >
                    {stat.value}
                  </motion.div>
                  <h3 className="text-white mb-3">{getField(stat, 'title')}</h3>
                  <p className="text-gray-400">{getField(stat, 'description')}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 relative overflow-hidden">
        <motion.div
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-black mb-6">{t.teamPage.cta.title}</h2>
            <p className="text-black/80 text-xl mb-8">{t.teamPage.cta.description}</p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <a href="/careers" className="inline-flex items-center justify-center px-8 py-6 bg-black hover:bg-gray-900 text-yellow-400 rounded-lg transition-colors">
                {t.teamPage.cta.button}
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
