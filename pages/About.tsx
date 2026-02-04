import React from 'react';
import Layout from '../components/Layout';
import SectionTitle from '../components/SectionTitle';
import { Target, Award, Globe } from 'lucide-react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { DICTIONARY } from '../locales/dictionary';

const About: React.FC = () => {
  const { t } = useLanguage();
  return (
    <Layout>
      {/* Cinematic Hero */}
      <section className="bg-ls-slate text-white pt-40 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <span className="text-ls-red font-display font-bold tracking-[0.3em] uppercase mb-4 block animate-fade-in-up">{t(DICTIONARY.about.since)}</span>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 animate-fade-in-up delay-100">{t(DICTIONARY.about.heroTitle)}</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed animate-fade-in-up delay-200">
            {t(DICTIONARY.about.heroDesc)}
          </p>
        </div>
      </section>

      {/* The Story */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-16 items-start">
            <div className="md:w-1/2 sticky top-24">
              <div className="relative">
                <div className="absolute top-4 left-4 w-full h-full border-2 border-ls-slate/10 z-0"></div>
                <img
                  src="/corporate_office.png"
                  alt="Corporate Office"
                  className="relative z-10 shadow-2xl w-full grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
            <div className="md:w-1/2">
              <SectionTitle align="left" title={t(DICTIONARY.about.commitment.title)} eyebrow={t(DICTIONARY.common.moreAboutUs)} />
              <div className="prose prose-lg text-gray-600 mb-10">
                <p className="mb-6">
                  {t(DICTIONARY.about.commitment.p1)}
                </p>
                <p>
                  {t(DICTIONARY.about.commitment.p2)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="border-l-4 border-ls-red pl-6 py-2">
                  <span className="block text-5xl font-display font-bold text-ls-slate mb-1">10+</span>
                  <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">{t(DICTIONARY.common.yearsExp)}</span>
                </div>
                <div className="border-l-4 border-ls-blue pl-6 py-2">
                  <span className="block text-5xl font-display font-bold text-ls-slate mb-1">500+</span>
                  <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">{t(DICTIONARY.common.projectsDelivered)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Grid */}
      <section className="py-24 bg-ls-light border-y border-gray-200">
        <div className="container mx-auto px-6">
          <SectionTitle title={t(DICTIONARY.about.values.title)} subtitle={t(DICTIONARY.about.values.subtitle)} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: t(DICTIONARY.about.values.vision.title), text: t(DICTIONARY.about.values.vision.text), color: "text-ls-blue" },
              { icon: Award, title: t(DICTIONARY.about.values.mission.title), text: t(DICTIONARY.about.values.mission.text), color: "text-ls-red" },
              { icon: Globe, title: t(DICTIONARY.about.values.reach.title), text: t(DICTIONARY.about.values.reach.text), color: "text-ls-slate" }
            ].map((val, i) => (
              <div key={i} className="bg-white p-10 shadow-lg border-t-4 border-transparent hover:border-ls-blue transition-all duration-300 group">
                <val.icon size={48} className={`${val.color} mb-6`} />
                <h3 className="text-2xl font-display font-bold text-ls-slate mb-4">{val.title}</h3>
                <p className="text-gray-600 leading-relaxed">{val.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-ls-slate text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-display font-bold text-white mb-8">{t(DICTIONARY.about.cta.title)}</h2>
          <Link to="/contact">
            <Button variant="primary" size="lg" withArrow>{t(DICTIONARY.about.cta.btn)}</Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default About;