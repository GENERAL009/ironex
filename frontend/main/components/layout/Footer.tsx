'use client';

import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { useLanguage } from '@/lib/LanguageContext';
import { translations, Language } from '@/lib/translations-full';

const SOCIAL_ICONS: Record<string, (p: any) => JSX.Element> = {
  facebook: (p) => <svg {...p} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>,
  instagram: (p) => <svg {...p} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>,
  linkedin: (p) => <svg {...p} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>,
  twitter: (p) => <svg {...p} viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
  telegram: (p) => <svg {...p} viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path></svg>,
  youtube: (p) => <svg {...p} viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"/><path fill="#000" d="M9.545 15.568V8.432L15.818 12z"/></svg>,
};

export function Footer() {
  const { language } = useLanguage();
  const t = translations[language as Language] || translations.EN;
  const [footerData, setFooterData] = useState<any[]>([]);


  const safe = (val: any): string => {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string') return val;
    if (typeof val === 'number') return String(val);
    if (typeof val === 'object') { const lk = language?.toLowerCase() || 'en'; return val[lk] || val.en || val.ru || val.uz || ''; }
    return String(val);
  };

  useEffect(() => {
    api.get('/settings').then((res: any) => {
      setFooterData(Array.isArray(res?.about_footer) ? res.about_footer : []);
    }).catch(() => {});
  }, []);

  // Extract contact values from footerData (skip index 0 = company name)
  const getFooterValue = (index: number, fallback: string) => {
    if (footerData.length > index) return safe(footerData[index].value) || fallback;
    return fallback;
  };

  const phone = getFooterValue(1, '+998 99 999 99 99');
  const phone2 = footerData.length > 2 ? safe(footerData[2]?.value) : '';
  const email = getFooterValue(3, 'info@ironex.com');
  const address = getFooterValue(4, 'Tashkent, Uzbekistan');
  const workingHours = getFooterValue(5, 'Mon-Fri: 9:00 AM - 6:00 PM');

  // Extract social media from about_footer
  const detectPlatform = (label: string, url: string): string => {
    const combined = (label + ' ' + url).toLowerCase();
    if (combined.includes('facebook')) return 'facebook';
    if (combined.includes('instagram')) return 'instagram';
    if (combined.includes('linkedin')) return 'linkedin';
    if (combined.includes('telegram') || combined.includes('t.me')) return 'telegram';
    if (combined.includes('twitter') || combined.includes('x.com')) return 'twitter';
    if (combined.includes('youtube')) return 'youtube';
    return '';
  };
  const extractedSocials = footerData.filter(item => {
    const val = safe(item.value);
    return val && (val.startsWith('http') || val.startsWith('www'));
  }).map(item => ({
    platform: detectPlatform(safe(item.label), safe(item.value)),
    url: safe(item.value),
  })).filter(s => s.platform);

  const quickLinks = [
    { label: t.nav.about, href: '/about' },
    { label: t.nav.services, href: '/services' },
    { label: t.nav.products, href: '/products' },
    { label: t.nav.team, href: '/team' },
    { label: t.nav.gallery, href: '/gallery' },
    { label: t.nav.contact, href: '/contacts' },
  ];

  return (
    <footer className="bg-gradient-to-b from-black to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center">
                <span className="text-black font-bold">IR</span>
              </div>
              <div>
                <div >{t.brandName}</div>
                <div className="text-yellow-400 text-xs">{t.brandTagline}</div>
              </div>
            </div>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              {t.footer.description}
            </p>
            
            {extractedSocials.length > 0 && (
              <div className="flex gap-3">
                {extractedSocials.map((social: any, index: number) => {
                  const platform = (social.platform || social.name || '').toLowerCase();
                  const SocialIcon = SOCIAL_ICONS[platform];
                  const url = social.url || social.link || '#';
                  return (
                    <motion.a
                      key={index}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 bg-white/10 hover:bg-yellow-400 rounded-lg flex items-center justify-center transition-all duration-100 group"
                      aria-label={platform}
                    >
                      {SocialIcon
                        ? <SocialIcon className="w-5 h-5 group-hover:text-black transition-colors duration-100" />
                        : <span className="text-sm font-bold group-hover:text-black">{platform.charAt(0).toUpperCase()}</span>
                      }
                    </motion.a>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="mb-6">{t.footer.quickLinks}</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-yellow-400 transition-colors inline-block "
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="mb-6">{t.footer.contactUs}</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                <div>
                  <a href={`tel:${phone.replace(/\s/g, '')}`} className="text-gray-400 hover:text-yellow-400 transition-colors block text-sm">{phone}</a>
                  {phone2 && <a href={`tel:${phone2.replace(/\s/g, '')}`} className="text-gray-400 hover:text-yellow-400 transition-colors block text-sm">{phone2}</a>}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                <a href={`mailto:${email}`} className="text-gray-400 hover:text-yellow-400 transition-colors text-sm">{email}</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                <div className="text-gray-400 text-sm leading-relaxed">{address}</div>
              </li>
            </ul>
          </motion.div>

          {/* Working Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="mb-6">{t.footer.workingHours}</h3>
            <div className="flex items-start gap-3 mb-6">
              <Clock className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
              <div className="text-gray-400 text-sm leading-relaxed">{workingHours}</div>
            </div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="mt-6 p-4 bg-gradient-to-r from-yellow-400/20 to-yellow-500/20 border border-yellow-400/30 rounded-lg"
            >
              <p className="text-sm text-yellow-400">
                {t.footer.emergency}
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 pt-8 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <p className="text-gray-400 text-[13px]">
                {t.footer.copyright}
              </p>
            </div>
            <div className="flex gap-6 text-[13px]">
              <a href="/privacy-policy" className="text-gray-400 hover:text-yellow-400 transition-colors">
                {t.footer.privacy}
              </a>
              <a href="/terms" className="text-gray-400 hover:text-yellow-400 transition-colors">
                {t.footer.terms}
              </a>
              <a href="/cookies" className="text-gray-400 hover:text-yellow-400 transition-colors">
                {t.footer.cookies}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

