'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/lib/LanguageContext';
import { Language } from '@/lib/translations-full';

const pageRoutes: Record<string, string> = {
  home: '/',
  about: '/about',
  services: '/services',
  products: '/products',
  team: '/team',
  gallery: '/gallery',
  careers: '/careers',
  contact: '/contact',
};

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const pathname = usePathname();
  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsLangMenuOpen(false);
  }, [pathname]);

  const navItems = [
    { name: t.nav.home, page: 'home' },
    { name: t.nav.about, page: 'about' },
    { name: t.nav.services, page: 'services' },
    { name: t.nav.products, page: 'products' },
    { name: t.nav.team, page: 'team' },
    { name: t.nav.gallery, page: 'gallery' },
    { name: t.nav.careers, page: 'careers' },
    { name: t.nav.contact, page: 'contact' },
  ];

  const languages: { code: Language; name: string }[] = [
    { code: 'EN', name: 'English' },
    { code: 'RU', name: 'Русский' },
    { code: 'UZ', name: "O'zbekcha" },
  ];

  const isActive = (page: string) => {
    const route = pageRoutes[page];
    if (page === 'home') return pathname === '/';
    return pathname.startsWith(route);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center flex-shrink-0 hover:opacity-90 transition-opacity">
            <motion.div whileHover={{ scale: 1.05 }}>
              <img
                src="/logo.svg"
                alt="IRONEX Logo"
                className="h-8 lg:h-10 w-auto object-contain"
              />
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 flex-1 justify-center">
            {navItems.map((item) => (
              <Link
                key={item.page}
                href={pageRoutes[item.page]}
                prefetch={true}
                className={`relative px-2 py-2 text-sm xl:text-base font-medium whitespace-nowrap transition-colors ${
                  isActive(item.page) ? 'text-yellow-400' : 'text-white hover:text-yellow-400'
                }`}
              >
                <motion.span
                  className="inline-block"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.name}
                </motion.span>
                {isActive(item.page) && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-400"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Language Switcher */}
          <div className="hidden lg:flex items-center gap-4 relative flex-shrink-0" ref={langMenuRef}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
              className="flex items-center gap-2 px-3 xl:px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors whitespace-nowrap"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm xl:text-base font-medium">{language}</span>
              <ChevronDown className="w-4 h-4" />
            </motion.button>

            <AnimatePresence>
              {isLangMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full right-0 mt-2 bg-black/95 backdrop-blur-md border border-white/10 rounded-lg overflow-hidden shadow-xl"
                >
                  {languages.map((lang) => (
                    <motion.button
                      key={lang.code}
                      whileHover={{ backgroundColor: 'rgba(250, 204, 21, 0.1)' }}
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsLangMenuOpen(false);
                      }}
                      className={`block w-full text-left px-4 py-3 transition-colors ${
                        language === lang.code ? 'text-yellow-400' : 'text-white'
                      }`}
                      style={language === lang.code ? { backgroundColor: 'rgba(250, 204, 21, 0.2)' } : {}}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{lang.code}</span>
                        <span className="text-xs opacity-70">{lang.name}</span>
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white p-2 flex-shrink-0"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{ height: isMobileMenuOpen ? 'auto' : 0, opacity: isMobileMenuOpen ? 1 : 0 }}
        className="lg:hidden overflow-hidden bg-black/95 backdrop-blur-md"
      >
        <div className="px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.page}
              href={pageRoutes[item.page]}
              prefetch={true}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block w-full text-left px-4 py-3 rounded-lg transition-colors ${
                isActive(item.page)
                  ? 'bg-yellow-400 text-black'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {item.name}
            </Link>
          ))}
          <div className="border-t border-white/10 pt-2">
            <div className="text-gray-400 text-xs px-4 py-2">Language / Язык / Til</div>
            {languages.map((lang) => (
              <motion.button
                key={lang.code}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setLanguage(lang.code);
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between w-full px-4 py-3 rounded-lg transition-colors ${
                  language === lang.code
                    ? 'bg-yellow-400 text-black'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <span>{lang.name}</span>
                <span className="text-sm opacity-70">{lang.code}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.nav>
  );
}
