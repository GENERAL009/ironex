'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { Briefcase, MapPin, Clock, ChevronDown, ChevronUp, Send, DollarSign, TrendingUp, Heart, Clock4, Target, Award, Users, Shield, CheckCircle, Star, Zap, Settings, Coffee, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/lib/LanguageContext';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { toast } from 'sonner';
import { api, cachedGet } from '@/lib/api';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

const ICON_MAP: Record<string, any> = {
  Target, Award, Users, Shield, CheckCircle, TrendingUp, Heart, Star, Zap, Settings,
  DollarSign, Clock4, Clock, Briefcase, Coffee, Calendar,
};

export const CareersFeature = React.memo(function CareersFeature() {
  const { t, language } = useLanguage();
  const [expandedJob, setExpandedJob] = useState<number | null>(null);
  const [benefitsList, setBenefitsList] = useState<any[]>([]);
  const [jobsList, setJobsList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    message: '',
  });

  const getField = (obj: any, field: string) => {
    if (!obj) return '';
    const langKey = language?.toLowerCase() || 'en';
    const flat = obj[`${field}_${langKey}`] || obj[`${field}_en`];
    if (flat && typeof flat !== 'object') return flat;
    if (flat && typeof flat === 'object') return flat[langKey] || flat.en || '';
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
      cachedGet('/benefits'),
      cachedGet('/jobs')
    ]).then(([benefitsRes, jobsRes]) => {
      setBenefitsList(Array.isArray(benefitsRes) ? benefitsRes : []);
      setJobsList(Array.isArray(jobsRes) ? jobsRes : []);
    }).catch(() => {}).finally(() => setIsLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/applications', formData);
      toast.success(t.careersPage.apply.form.success);
      setFormData({ name: '', email: '', phone: '', position: '', message: '' });
    } catch {
      toast.error('Failed to submit application');
    } finally {
      setSubmitting(false);
    }
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  const defaultBenefitIcons = [DollarSign, TrendingUp, Heart, Clock4];
  const benefits = benefitsList;
  const jobs = jobsList;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1578988247876-ce2647da8195?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmYWN0b3J5JTIwd29ya2VycyUyMHRlYW18ZW58MXx8fHwxNzY0NDI0NDUzfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Team"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block px-4 py-2 backdrop-blur-sm border border-yellow-400/30 rounded-full mb-6" style={{ backgroundColor: 'rgba(250, 204, 21, 0.2)' }}>
              <span className="text-yellow-400">{t.careersPage.hero.badge}</span>
            </div>
            <h1 className="text-white mb-6">{t.careersPage.hero.title}</h1>
            <p className="text-gray-300 text-xl max-w-3xl mx-auto">{t.careersPage.hero.description}</p>
          </motion.div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-white mb-4">{t.careersPage.why.title}</h2>
            <p className="text-gray-400 text-xl">{t.careersPage.why.description}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit: any, index: number) => {
              const Icon = (benefit.icon && ICON_MAP[benefit.icon]) || defaultBenefitIcons[index % defaultBenefitIcons.length];
              return (
                <motion.div key={benefit.id || index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} whileHover={{ y: -10 }} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-yellow-400/50 transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-black" />
                  </div>
                  <h3 className="text-white mb-3">{safe(getField(benefit, 'title') || benefit.title)}</h3>
                  <p className="text-gray-400">{safe(getField(benefit, 'description') || benefit.description)}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-white mb-4">{t.careersPage.positions.title}</h2>
            <p className="text-gray-400 text-xl">{t.careersPage.positions.description}</p>
          </motion.div>

          <div className="space-y-6">
            {jobs.map((job: any, index: number) => {
              const jobTitle = safe(getField(job, 'title') || job.title);
              const jobDept = safe(getField(job, 'department') || job.department);
              const jobDesc = safe(getField(job, 'description') || job.description);
              const jobLocation = safe(job.location || '');
              const jobType = safe(job.type || '');
              const langKey = language?.toLowerCase() || 'en';
              const reqValue = job[`requirements_${langKey}`] || job[`requirements_en`] || job.requirements;
              let jobReqs: string[] = [];
              if (Array.isArray(reqValue)) {
                jobReqs = reqValue;
              } else if (typeof reqValue === 'object' && reqValue !== null) {
                const nested = reqValue[langKey] || reqValue.en || [];
                jobReqs = Array.isArray(nested) ? nested : (typeof nested === 'string' ? nested.split('\n').filter(Boolean) : []);
              } else if (typeof reqValue === 'string') {
                jobReqs = reqValue.split('\n').filter(Boolean);
              }
              return (
                <motion.div key={job.id || index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-yellow-400/50 transition-all duration-300">
                  <div className="p-6 cursor-pointer" onClick={() => setExpandedJob(expandedJob === index ? null : index)}>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-white mb-2">{jobTitle}</h3>
                        <div className="flex flex-wrap gap-4 text-gray-400">
                          {jobDept && <div className="flex items-center gap-2"><Briefcase className="w-4 h-4" /><span>{jobDept}</span></div>}
                          {jobLocation && <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /><span>{jobLocation}</span></div>}
                          {jobType && <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>{jobType}</span></div>}
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setFormData(prev => ({ ...prev, position: jobTitle }));
                            document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="bg-yellow-400 text-black hover:bg-yellow-500"
                        >
                          {t.careersPage.positions.apply}
                        </Button>
                        {expandedJob === index ? <ChevronUp className="w-5 h-5 text-yellow-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                      </div>
                    </div>
                  </div>

                  {expandedJob === index && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="border-t border-white/10 p-6 bg-black/20">
                      {jobDesc && <p className="text-gray-300 mb-6">{jobDesc}</p>}
                      {jobReqs.length > 0 && (
                        <div>
                          <h4 className="text-white mb-3">{t.careersPage.positions.requirements}:</h4>
                          <ul className="space-y-2">
                            {jobReqs.map((req: string, reqIndex: number) => (
                              <li key={reqIndex} className="flex items-start gap-2 text-gray-400">
                                <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mt-2" />
                                <span>{safe(req)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="application-form" className="py-12 sm:py-16 md:py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-white mb-4">{t.careersPage.apply.title}</h2>
            <p className="text-gray-400 text-xl">{t.careersPage.apply.description}</p>
          </motion.div>

          <motion.form initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-white mb-2">{t.careersPage.apply.form.name}</label>
                <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder={t.careersPage.apply.form.namePlaceholder} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 transition-colors" />
              </div>
              <div>
                <label className="block text-white mb-2">{t.careersPage.apply.form.email}</label>
                <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder={t.careersPage.apply.form.emailPlaceholder} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 transition-colors" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-white mb-2">{t.careersPage.apply.form.phone}</label>
                <input type="tel" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder={t.careersPage.apply.form.phonePlaceholder} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 transition-colors" />
              </div>
              <div>
                <label className="block text-white mb-2">{t.careersPage.apply.form.position}</label>
                <input type="text" required value={formData.position} onChange={(e) => setFormData({ ...formData, position: e.target.value })} placeholder={t.careersPage.apply.form.positionPlaceholder} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 transition-colors" />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-white mb-2">{t.careersPage.apply.form.message}</label>
              <textarea required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder={t.careersPage.apply.form.messagePlaceholder} rows={6} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 transition-colors resize-none" />
            </div>

            <Button type="submit" disabled={submitting} className="w-full bg-yellow-400 text-black hover:bg-yellow-500 py-6 text-lg disabled:opacity-50">
              <Send className="w-5 h-5 mr-2" />
              {submitting ? 'Sending...' : t.careersPage.apply.form.submit}
            </Button>
          </motion.form>
        </div>
      </section>


    </div>
  );
});
