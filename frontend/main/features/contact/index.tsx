'use client';

import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, MoveUpRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { cachedGet } from '@/lib/api';

export function ContactFeature() {
  const { language, t } = useLanguage();
  const cp = t.contactPage;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [locationText, setLocationText] = useState('Tashkent, Uzbekistan');
  const [locationUrl, setLocationUrl] = useState('https://maps.app.goo.gl/HRL88h2agKScfY2Y7');

  const [footerData, setFooterData] = useState<any[]>([]);

  useEffect(() => {
    cachedGet('/settings')
      .then((data: any) => {
        if (data?.contact_location?.text) setLocationText(data.contact_location.text);
        if (data?.contact_location?.url) setLocationUrl(data.contact_location.url);
        if (Array.isArray(data?.about_footer)) setFooterData(data.about_footer);
      })
      .catch(() => { });
  }, []);

  const safe = (val: any): string => {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string') return val;
    if (typeof val === 'number') return String(val);
    if (typeof val === 'object') { const lk = language?.toLowerCase() || 'en'; return val[lk] || val.en || val.ru || val.uz || ''; }
    return String(val);
  };

  const getFooterValue = (index: number, fallback: string) => {
    if (footerData.length > index) return safe(footerData[index].value) || fallback;
    return fallback;
  };

  const phone = getFooterValue(1, '+998 99 999 99 99');
  const phone2 = footerData.length > 2 ? safe(footerData[2]?.value) : '';
  const email = getFooterValue(3, 'info@ironex.com');
  const address = getFooterValue(4, locationText);
  const workingHours = getFooterValue(5, 'Mon-Fri: 9:00 AM - 6:00 PM');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage(null);
    try {
      const res = await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error();
      setSubmitMessage({ type: 'success', text: cp.form.success });
      setFormData({ name: '', phone: '', email: '', subject: '', message: '' });
    } catch {
      setSubmitMessage({ type: 'error', text: cp.form.error ?? 'Error. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    { icon: Phone, title: cp.info.phone, details: [phone, ...(phone2 ? [phone2] : [])], isAddress: false },
    { icon: Mail, title: cp.info.email, details: [email], isAddress: false },
    { icon: MapPin, title: cp.info.address, details: [address], isAddress: true },
    { icon: Clock, title: cp.info.hours, details: [workingHours], isAddress: false },
  ];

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
              {cp.hero.badge}
            </motion.div>
            <h1 className="text-white mb-4 sm:mb-6 px-4">{cp.hero.title}</h1>
            <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl mx-auto px-4">
              {cp.hero.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 sm:py-16 md:py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Card className="p-4 sm:p-6 bg-gray-900 border-white/10 hover:border-yellow-400/50 transition-all h-full">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center mb-3 sm:mb-4"
                  >
                    <info.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </motion.div>
                  <h3 className="text-white mb-2 sm:mb-3 text-base sm:text-lg">{info.title}</h3>
                  <div className="space-y-1">
                    {info.details.map((detail, detailIndex) => (
                      info.isAddress ? (
                        <a
                          key={detailIndex}
                          href={locationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 text-sm sm:text-base break-words hover:text-yellow-400 transition-colors underline-offset-2 hover:underline"
                        >{detail}</a>
                      ) : (
                        <p key={detailIndex} className="text-gray-400 text-sm sm:text-base break-words">{detail}</p>
                      )
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Main Contact Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12">
            {/* Contact Form */}
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Card className="p-4 sm:p-6 md:p-8 bg-gray-900 border-white/10">
                <h2 className="text-white mb-4 sm:mb-6">{cp.form.title}</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <motion.div animate={{ scale: focusedField === 'name' ? 1.02 : 1 }} transition={{ duration: 0.2 }}>
                    <label htmlFor="name" className="block text-white mb-2">{cp.form.name} *</label>
                    <Input id="name" name="name" type="text" value={formData.name} onChange={handleChange} onFocus={() => setFocusedField('name')} onBlur={() => setFocusedField(null)} required className="bg-black border-white/20 text-white focus:border-yellow-400 transition-all" placeholder={cp.form.namePlaceholder} />
                  </motion.div>

                  <motion.div animate={{ scale: focusedField === 'phone' ? 1.02 : 1 }} transition={{ duration: 0.2 }}>
                    <label htmlFor="phone" className="block text-white mb-2">{cp.form.phone} *</label>
                    <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} onFocus={() => setFocusedField('phone')} onBlur={() => setFocusedField(null)} required className="bg-black border-white/20 text-white focus:border-yellow-400 transition-all" placeholder={cp.form.phonePlaceholder} />
                  </motion.div>

                  <motion.div animate={{ scale: focusedField === 'email' ? 1.02 : 1 }} transition={{ duration: 0.2 }}>
                    <label htmlFor="email" className="block text-white mb-2">{cp.form.email} *</label>
                    <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} onFocus={() => setFocusedField('email')} onBlur={() => setFocusedField(null)} required className="bg-black border-white/20 text-white focus:border-yellow-400 transition-all" placeholder={cp.form.emailPlaceholder} />
                  </motion.div>

                  <motion.div animate={{ scale: focusedField === 'subject' ? 1.02 : 1 }} transition={{ duration: 0.2 }}>
                    <label htmlFor="subject" className="block text-white mb-2">{cp.form.subject}</label>
                    <Input id="subject" name="subject" type="text" value={formData.subject} onChange={handleChange} onFocus={() => setFocusedField('subject')} onBlur={() => setFocusedField(null)} className="bg-black border-white/20 text-white focus:border-yellow-400 transition-all" placeholder={cp.form.subjectPlaceholder} />
                  </motion.div>

                  <motion.div animate={{ scale: focusedField === 'message' ? 1.02 : 1 }} transition={{ duration: 0.2 }}>
                    <label htmlFor="message" className="block text-white mb-2">{cp.form.message} *</label>
                    <Textarea id="message" name="message" value={formData.message} onChange={handleChange} onFocus={() => setFocusedField('message')} onBlur={() => setFocusedField(null)} required rows={6} className="bg-black border-white/20 text-white focus:border-yellow-400 transition-all resize-none" placeholder={cp.form.messagePlaceholder} />
                  </motion.div>

                  {submitMessage && (
                    <div className={`p-4 mb-4 rounded ${submitMessage.type === 'success' ? 'bg-green-500' : 'bg-red-500'} text-white`}>
                      {submitMessage.text}
                    </div>
                  )}

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button type="submit" className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black py-6" disabled={isSubmitting}>
                      {isSubmitting ? cp.form.sending : cp.form.send}
                      <Send className="ml-2 w-5 h-5" />
                    </Button>
                  </motion.div>
                </form>
              </Card>
            </motion.div>

            {/* Map */}
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
              <Card className="overflow-hidden bg-gray-900 border-white/10 h-[400px]">
                <a
                  href={locationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center group block"
                >
                  <div className="text-center z-10 relative">
                    <MapPin className="w-16 h-16 text-yellow-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                    <p className="text-white mb-2">{cp.visit}</p>
                    <p className="text-gray-400 group-hover:text-yellow-400 transition-colors">{locationText}</p>
                    <div className="flex items-center justify-center gap-1 mt-2">
                      <p className="text-yellow-400/60 text-xs uppercase tracking-widest font-bold group-hover:text-yellow-400 transition-colors">Google Maps </p>
                      <MoveUpRight className="text-white" size={16} />
                    </div>
                  </div>
                  <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full" style={{ backgroundColor: 'rgba(250, 204, 21, 0.2)' }} />
                  </motion.div>
                  <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0.5 }} className="absolute inset-0 flex items-center justify-center">
                    <div className="w-48 h-48 rounded-full" style={{ backgroundColor: 'rgba(250, 204, 21, 0.1)' }} />
                  </motion.div>
                </a>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-yellow-400/10 to-transparent border-yellow-400/30">
                <h3 className="text-white mb-4">{cp.immediate.title}</h3>
                <p className="text-gray-400 mb-6">{cp.immediate.description}</p>
                <div className="space-y-4">
                  <motion.a href={`tel:${phone.replace(/\s/g, '')}`} whileHover={{ x: 5 }} className="flex items-center gap-3 text-yellow-400 hover:text-yellow-300 transition-colors">
                    <Phone className="w-5 h-5" />
                    <span>{cp.immediate.callNow} {phone}</span>
                  </motion.a>
                  <motion.a href={`mailto:${email}`} whileHover={{ x: 5 }} className="flex items-center gap-3 text-yellow-400 hover:text-yellow-300 transition-colors">
                    <Mail className="w-5 h-5" />
                    <span>{email}</span>
                  </motion.a>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
