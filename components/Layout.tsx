import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin, ChevronRight, ArrowRight, Instagram, Linkedin, Facebook, Globe } from 'lucide-react';
import { COMPANY_INFO, NAV_LINKS } from '../constants';
import Button from './Button';
import { useLanguage } from '../contexts/LanguageContext';
import { DICTIONARY } from '../locales/dictionary';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === 'id' ? 'en' : 'id');
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white selection:bg-ls-red selection:text-white relative overflow-x-hidden w-full">
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-ls-blue to-ls-red z-[60] transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress * 100}%` }}
      ></div>

      {/* Advanced Header */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-gray-100 py-3'
          : 'bg-transparent py-6 border-transparent'
          }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center">
            {/* Logo Group */}
            <Link to="/" className="flex items-center group flex-shrink-0">
              <div className="flex flex-col items-start pl-4">
                <span className={`text-2xl font-display font-bold leading-none tracking-tight transition-colors ${scrolled ? 'text-ls-blue' : 'text-white'}`}>
                  PT TRINUSA
                </span>
                <span className="text-[10px] font-bold text-ls-red tracking-[0.2em] uppercase">
                  Central International
                </span>
              </div>
              <div className={`h-10 w-px mx-4 ${scrolled ? 'bg-gray-300' : 'bg-white/30'}`}></div>
              <div className="flex flex-col">
                <span className={`text-xl font-display font-bold leading-none ${scrolled ? 'text-ls-charcoal' : 'text-white'}`}>LS ELECTRIC</span>
                <span className={`text-[9px] uppercase tracking-wider ${scrolled ? 'text-gray-500' : 'text-gray-300'}`}>{t(DICTIONARY.common.authorizedDistributor)}</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center space-x-6 flex-shrink-0 ml-12">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-xs font-bold uppercase tracking-widest transition-all duration-300 relative group py-2 whitespace-nowrap ${isActive(link.path)
                    ? 'text-ls-red'
                    : scrolled ? 'text-ls-slate hover:text-ls-blue' : 'text-white/90 hover:text-white'
                    }`}
                >
                  {t(link.label)}
                  <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-ls-red transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${isActive(link.path) ? 'scale-x-100' : ''}`}></span>
                </Link>
              ))}

              {/* Language Switcher */}
              <button
                onClick={toggleLanguage}
                className={`flex items-center gap-2 text-xs font-bold px-3 py-1 rounded-full border transition-all ${scrolled
                  ? 'border-gray-300 text-ls-slate hover:bg-gray-100'
                  : 'border-white/30 text-white hover:bg-white/10'
                  }`}
              >
                <Globe size={14} />
                <span>{language === 'id' ? 'ID' : 'EN'}</span>
              </button>

              <Link to="/rfq">
                <Button variant={scrolled ? "primary" : "white"} size="sm" className="ml-4 whitespace-nowrap">{t(DICTIONARY.common.requestQuote)}</Button>
              </Link>
            </nav>

            {/* Mobile Toggle */}
            <div className="xl:hidden flex items-center gap-4">
              <button
                onClick={toggleLanguage}
                className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded border transition-all ${scrolled || isMobileMenuOpen
                  ? 'border-gray-500 text-gray-500' // Dark text on scroll or light menu? Wait, if we go dark menu, this needs to be visible.
                  : 'border-white/30 text-white'
                  } ${isMobileMenuOpen ? '!text-white !border-white/30' : ''}`}
              >
                <Globe size={14} />
                <span>{language === 'id' ? 'ID' : 'EN'}</span>
              </button>
              <button
                className={`p-2 z-50 transition-colors ${scrolled && !isMobileMenuOpen ? 'text-ls-slate' : 'text-white'}`}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 bg-ls-slate z-40 flex flex-col pt-32 px-6 animate-fade-in-up h-screen w-screen overflow-y-auto">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-grid-pattern-dark opacity-10 pointer-events-none z-0"></div>

            <div className="flex flex-col space-y-6 relative z-10">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-3xl font-display font-bold border-b border-white/10 pb-4 ${isActive(link.path) ? 'text-ls-red' : 'text-white'
                    }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t(link.label)}
                </Link>
              ))}
              <div className="pt-8">
                <Link to="/rfq" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="primary" fullWidth size="lg" className="shadow-2xl shadow-red-900/20">{t(DICTIONARY.common.requestQuote)}</Button>
                </Link>
              </div>

              <div className="mt-8 text-gray-400 text-sm">
                <p className="mb-2">{COMPANY_INFO.addressHead}</p>
                <p>{COMPANY_INFO.phoneMain}</p>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-0 w-full overflow-hidden">
        {children}
      </main>

      {/* Corporate Footer */}
      <footer className="bg-ls-slate text-white pt-24 border-t-4 border-ls-red relative overflow-hidden w-full">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-10 pointer-events-none"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-ls-blue/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

            {/* Brand */}
            <div>
              <div className="mb-8">
                <h3 className="text-3xl font-display font-bold leading-none mb-1 text-white">PT TRINUSA</h3>
                <p className="text-xs text-ls-red font-bold uppercase tracking-[0.2em]">Central International</p>
              </div>
              <p className="text-gray-400 leading-relaxed mb-8 text-sm">
                {t(DICTIONARY.home.heroDesc)}
              </p>

              <div className="flex space-x-4 mb-8">
                <a href="#" className="w-10 h-10 rounded bg-white/5 flex items-center justify-center text-gray-400 hover:bg-ls-red hover:text-white transition-all">
                  <Linkedin size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded bg-white/5 flex items-center justify-center text-gray-400 hover:bg-ls-red hover:text-white transition-all">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded bg-white/5 flex items-center justify-center text-gray-400 hover:bg-ls-red hover:text-white transition-all">
                  <Facebook size={18} />
                </a>
              </div>
            </div>

            {/* Sitemap */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-white mb-8 border-b border-gray-800 pb-4">{t(DICTIONARY.common.company)}</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                {NAV_LINKS.slice(0, 4).map(link => (
                  <li key={link.path}>
                    <Link to={link.path} className="hover:text-ls-red transition-colors flex items-center group">
                      <ChevronRight size={12} className="mr-2 text-gray-600 group-hover:text-ls-red transition-colors" /> {t(link.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Solutions */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-white mb-8 border-b border-gray-800 pb-4">{t(DICTIONARY.common.sitemap)}</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><Link to="/products" className="hover:text-white transition-colors">{t(DICTIONARY.common.viewSpecs)}</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-white mb-8 border-b border-gray-800 pb-4">{t(DICTIONARY.common.headquarters)}</h4>
              <ul className="space-y-6 text-sm text-gray-400">
                <li className="flex items-start">
                  <MapPin size={20} className="mr-4 text-ls-red flex-shrink-0 mt-1" />
                  <span className="leading-relaxed">{COMPANY_INFO.addressHead}</span>
                </li>
                <li className="flex items-center">
                  <Phone size={20} className="mr-4 text-ls-red flex-shrink-0" />
                  <span className="font-mono text-white tracking-wide">{COMPANY_INFO.phoneMain}</span>
                </li>
                <li className="flex items-center">
                  <Mail size={20} className="mr-4 text-ls-red flex-shrink-0" />
                  <span>{COMPANY_INFO.email}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 py-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 uppercase tracking-wider">
            <p>&copy; {new Date().getFullYear()} PT Trinusa Central International. {t(DICTIONARY.common.copyright)}.</p>
            <div className="flex space-x-8 mt-4 md:mt-0">
              <Link to="/about" className="hover:text-white transition-colors">{t(DICTIONARY.common.privacy)}</Link>
              <Link to="/contact" className="hover:text-white transition-colors">{t(DICTIONARY.common.terms)}</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default Layout;