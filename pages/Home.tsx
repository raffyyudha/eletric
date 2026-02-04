import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, Layers, BarChart3, ArrowRight, Check } from 'lucide-react';
import Layout from '../components/Layout';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import { PRODUCTS, SOLUTIONS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import { DICTIONARY } from '../locales/dictionary';

const Home: React.FC = () => {
  const { t } = useLanguage();
  return (
    <Layout>
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center bg-ls-slate overflow-hidden">
        {/* Background Layers */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-ls-slate/90 via-ls-slate/60 to-ls-blue/10 z-10"></div>
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-50"></div>
          <div className="absolute inset-0 bg-grid-pattern-dark opacity-10"></div>
        </div>

        <div className="container mx-auto px-6 relative z-20 pt-20">
          <div className="max-w-5xl">
            <div className="animate-fade-in-up">
              <span className="inline-flex items-center px-4 py-1 mb-8 border border-ls-red/30 bg-ls-red/10 text-ls-red text-xs font-display font-bold tracking-[0.2em] uppercase rounded-full backdrop-blur-sm">
                <span className="w-2 h-2 bg-ls-red rounded-full mr-3 animate-pulse"></span>
                {t(DICTIONARY.home.officialPartner)}
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl xl:text-8xl font-display font-bold text-white leading-[0.9] mb-10 animate-fade-in-up delay-100 drop-shadow-2xl break-words">
              {t(DICTIONARY.home.heroLine1)} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">{t(DICTIONARY.home.heroLineMiddle)}</span> <br />
              <span className="text-ls-red">{t(DICTIONARY.home.heroLine2)}</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-400 mb-12 leading-relaxed max-w-2xl border-l-2 border-ls-red pl-8 animate-fade-in-up delay-200">
              {t(DICTIONARY.home.heroDesc)}
            </p>

            <div className="flex flex-col sm:flex-row gap-6 animate-fade-in-up delay-300">
              <Link to="/rfq">
                <Button variant="primary" size="lg" withArrow>{t(DICTIONARY.common.requestQuote)}</Button>
              </Link>
              <Link to="/products">
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-ls-slate">
                  {t(DICTIONARY.common.exploreCatalog)}
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-0 right-0 bg-white/5 backdrop-blur-md border-t border-l border-white/10 z-30 hidden lg:block p-8">
          <div className="grid grid-cols-2 gap-12">
            {[
              { label: t(DICTIONARY.home.floatStats.productsStocked), value: "15K+" },
              { label: t(DICTIONARY.home.floatStats.majorProjects), value: "500+" },
            ].map((stat, idx) => (
              <div key={idx}>
                <p className="text-white font-display font-bold text-3xl">{stat.value}</p>
                <p className="text-ls-red text-xs uppercase tracking-wider font-bold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CREDIBILITY / ABOUT TEASER */}
      <section className="py-24 bg-white relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-ls-light skew-x-12 transform origin-top-right -z-10"></div>
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2">
              <SectionTitle
                align="left"
                eyebrow={t(DICTIONARY.home.whoWeAre.eyebrow)}
                title={t(DICTIONARY.home.whoWeAre.title)}
                subtitle={t(DICTIONARY.home.whoWeAre.subtitle)}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
                {[
                  { icon: ShieldCheck, title: t(DICTIONARY.home.whoWeAre.features.genuine.title), desc: t(DICTIONARY.home.whoWeAre.features.genuine.desc) },
                  { icon: Zap, title: t(DICTIONARY.home.whoWeAre.features.fastDelivery.title), desc: t(DICTIONARY.home.whoWeAre.features.fastDelivery.desc) },
                  { icon: Layers, title: t(DICTIONARY.home.whoWeAre.features.techSupport.title), desc: t(DICTIONARY.home.whoWeAre.features.techSupport.desc) },
                  { icon: BarChart3, title: t(DICTIONARY.home.whoWeAre.features.costEffective.title), desc: t(DICTIONARY.home.whoWeAre.features.costEffective.desc) },
                ].map((item, i) => (
                  <div key={i} className="flex items-start group">
                    <div className="mt-1 mr-4 text-ls-red transition-transform group-hover:scale-110">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-ls-slate font-display text-lg mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-12">
                <Link to="/about">
                  <Button variant="dark" size="sm" withArrow>{t(DICTIONARY.common.moreAboutUs)}</Button>
                </Link>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="relative z-10 rounded shadow-2xl overflow-hidden">
                <img src="/engineering_lab.webp" alt="Industrial Engineering" className="w-full h-auto transform hover:scale-105 transition-transform duration-700" />
              </div>
              {/* Decorative Frame */}
              <div className="absolute -top-6 -right-6 w-full h-full border-2 border-ls-slate z-0"></div>
              <div className="absolute bottom-10 -left-10 bg-ls-blue text-white p-8 max-w-xs shadow-xl z-20">
                <p className="font-display text-4xl font-bold mb-2">LS Electric</p>
                <p className="text-sm text-blue-100 leading-tight">{t(DICTIONARY.home.whoWeAre.lsDesc)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS SLIDER (Grid) */}
      <section className="py-24 bg-ls-slate text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-5"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-ls-red font-display font-bold text-xs tracking-[0.2em] uppercase mb-4 block">{t(DICTIONARY.home.portfolio.eyebrow)}</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold">{t(DICTIONARY.home.portfolio.title)}</h2>
            </div>
            <Link to="/products">
              <Button variant="outline" className="text-white border-white hover:bg-white hover:text-ls-slate">{t(DICTIONARY.common.viewAllProducts)}</Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map((product, idx) => (
              <div key={product.id} className="group relative bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-500 flex flex-col">
                <div className="h-64 p-8 flex items-center justify-center bg-gradient-to-b from-white/5 to-transparent relative overflow-hidden">
                  <div className="absolute inset-0 bg-ls-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay"></div>
                  <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain drop-shadow-2xl transform group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-6 relative flex-grow flex flex-col">
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-ls-red to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <p className="text-xs text-ls-red font-bold uppercase tracking-wider mb-2">{t(product.category)}</p>
                  <h3 className="text-xl font-bold mb-4 font-display">{product.name}</h3>
                  <div className="mt-auto">
                    <Link to="/products" className="inline-flex items-center text-sm font-bold text-gray-400 group-hover:text-white transition-colors uppercase tracking-wide">
                      {t(DICTIONARY.common.viewSpecs)} <ArrowRight size={14} className="ml-2" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTIONS GRID */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <SectionTitle title={t(DICTIONARY.home.solutions.title)} subtitle={t(DICTIONARY.home.solutions.subtitle)} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 auto-rows-[350px]">
            {/* Feature Card */}
            <div className="md:col-span-2 row-span-1 md:row-span-2 relative group overflow-hidden shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-t from-ls-slate via-ls-slate/40 to-transparent z-10"></div>
              <img src="/power_dist.webp" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Power Distribution" />
              <div className="absolute bottom-0 left-0 p-10 z-20">
                <div className="bg-ls-red w-16 h-1 mb-6"></div>
                <h3 className="text-4xl font-display font-bold text-white mb-4">{t(DICTIONARY.home.solutions.featureCard.title)}</h3>
                <p className="text-gray-200 max-w-lg mb-8 leading-relaxed">{t(DICTIONARY.home.solutions.featureCard.desc)}</p>
                <Button variant="white" size="sm">{t(DICTIONARY.home.solutions.featureCard.btn)}</Button>
              </div>
            </div>

            {/* Smaller Cards */}
            {SOLUTIONS.slice(1).map((sol, idx) => (
              <div key={idx} className="bg-white p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-ls-blue/30 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="w-16 h-16 bg-ls-light rounded-none flex items-center justify-center mb-8 text-ls-blue group-hover:bg-ls-blue group-hover:text-white transition-colors">
                    <sol.icon size={32} />
                  </div>
                  <h4 className="text-2xl font-display font-bold text-ls-slate mb-3 group-hover:text-ls-blue transition-colors">{t(sol.title)}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{t(sol.description)}</p>
                </div>
                <div className="mt-6 pt-6 border-t border-gray-50">
                  <Link to="/solutions" className="text-ls-slate text-sm font-bold uppercase tracking-wider flex items-center group-hover:text-ls-red transition-colors">
                    {t(DICTIONARY.common.learnMore)} <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="relative py-32 bg-ls-blue overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-10"></div>
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-ls-red/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2"></div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">{t(DICTIONARY.home.cta.title)}</h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-12 font-light">
            {t(DICTIONARY.home.cta.desc)}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/rfq">
              <Button variant="white" size="lg" className="text-ls-blue font-bold">{t(DICTIONARY.common.getQuote)}</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">{t(DICTIONARY.common.contactSales)}</Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;