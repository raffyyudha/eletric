import React from 'react';
import Layout from '../components/Layout';
import SectionTitle from '../components/SectionTitle';
import { SOLUTIONS } from '../constants';
import { Check } from 'lucide-react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

import { useLanguage } from '../contexts/LanguageContext';
import { DICTIONARY } from '../locales/dictionary';

const Solutions: React.FC = () => {
  const { t } = useLanguage();
  return (
    <Layout>
      {/* Dark Hero */}
      <section className="bg-ls-slate text-white pt-40 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10">
          <SectionTitle
            title={t(DICTIONARY.home.solutions.header.title)}
            subtitle={t(DICTIONARY.home.solutions.header.subtitle)}
            light
            eyebrow={t(DICTIONARY.home.solutions.header.eyebrow)}
          />
        </div>
      </section>

      <section className="bg-white">
        {SOLUTIONS.map((sol, index) => (
          <div key={index} className={`py-24 border-b border-gray-100 ${index % 2 === 1 ? 'bg-ls-light' : 'bg-white'}`}>
            <div className="container mx-auto px-6">
              <div className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 items-center`}>

                {/* Visual Side */}
                <div className="lg:w-1/2 relative">
                  <div className="relative rounded-xl overflow-hidden shadow-2xl group">
                    <div className="absolute inset-0 bg-ls-blue/20 mix-blend-multiply transition-opacity group-hover:opacity-0"></div>
                    <img
                      src={index === 0 ? "/power_dist.webp" : `https://images.unsplash.com/photo-${index % 2 === 0 ? '1581092160562-404231307188' : '1581092335397-9583eb92d232'}?q=80&w=1200&auto=format&fit=crop`}
                      alt={t(sol.title)}
                      className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  {/* Decorative Square */}
                  <div className={`absolute -bottom-6 ${index % 2 === 1 ? '-left-6' : '-right-6'} w-32 h-32 bg-ls-red/10 -z-10 rounded-lg`}></div>
                </div>

                {/* Content Side */}
                <div className="lg:w-1/2">
                  <div className="flex items-center mb-6">
                    <div className="p-4 bg-white border border-gray-100 shadow-lg rounded mr-6 text-ls-red">
                      <sol.icon size={32} />
                    </div>
                    <h3 className="text-3xl md:text-4xl font-display font-bold text-ls-slate">{t(sol.title)}</h3>
                  </div>

                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {t(sol.description)} {t(DICTIONARY.home.solutions.extraDesc)}
                  </p>

                  <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm mb-10">
                    <h4 className="font-bold text-sm uppercase tracking-wider text-ls-slate mb-6">{t(DICTIONARY.home.solutions.capabilities.title)}</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        DICTIONARY.home.solutions.capabilities.list.design,
                        DICTIONARY.home.solutions.capabilities.list.procurement,
                        DICTIONARY.home.solutions.capabilities.list.installation,
                        DICTIONARY.home.solutions.capabilities.list.maintenance,
                        DICTIONARY.home.solutions.capabilities.list.testing,
                        DICTIONARY.home.solutions.capabilities.list.upgrades
                      ].map((cap, i) => (
                        <li key={i} className="flex items-center text-sm font-medium text-gray-600">
                          <Check size={16} className="text-ls-red mr-3" /> {t(cap)}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link to="/contact">
                    <Button variant="secondary" withArrow>{t(DICTIONARY.home.solutions.requestConsultation)}</Button>
                  </Link>
                </div>

              </div>
            </div>
          </div>
        ))}
      </section>
    </Layout>
  );
};

export default Solutions;