import React from 'react';
import Layout from '../components/Layout';
import SectionTitle from '../components/SectionTitle';
import { INDUSTRIES } from '../constants';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { DICTIONARY } from '../locales/dictionary';

const Industries: React.FC = () => {
  const { t } = useLanguage();
  return (
    <Layout>
      <section className="bg-ls-slate text-white pt-40 pb-20">
        <div className="container mx-auto px-6 text-center">
          <SectionTitle
            title={t(DICTIONARY.industries.title)}
            subtitle={t(DICTIONARY.industries.subtitle)}
            light
            eyebrow={t(DICTIONARY.industries.eyebrow)}
          />
        </div>
      </section>

      <section className="bg-ls-slate pb-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 gap-1">
            {INDUSTRIES.map((ind, idx) => (
              <div key={idx} className="relative h-[400px] md:h-[500px] group overflow-hidden border-b border-gray-800 last:border-0">
                {/* Background Image */}
                <img
                  src={ind.image}
                  alt={t(ind.title)}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-ls-slate via-ls-slate/80 to-transparent"></div>

                {/* Content Overlay */}
                <div className="absolute inset-0 flex items-center">
                  <div className="container mx-auto px-6 md:px-12">
                    <div className="max-w-2xl transform transition-transform duration-500 translate-x-0 group-hover:translate-x-4">
                      <div className="flex items-center space-x-4 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        <span className="h-[1px] w-12 bg-ls-red"></span>
                        <span className="text-ls-red font-bold uppercase tracking-widest text-sm">{t(DICTIONARY.industries.keySector)}</span>
                      </div>
                      <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 group-hover:text-ls-accent transition-colors">{t(ind.title)}</h2>
                      <p className="text-xl text-gray-300 mb-8 max-w-lg leading-relaxed">{t(ind.description)}</p>
                      <ul className="flex flex-wrap gap-4 mb-8">
                        {[DICTIONARY.industries.tags.reli, DICTIONARY.industries.tags.eff, DICTIONARY.industries.tags.safe].map((tag, tIdx) => (
                          <span key={tIdx} className="px-3 py-1 border border-gray-600 text-gray-400 text-xs uppercase tracking-wider rounded-full">{t(tag)}</span>
                        ))}
                      </ul>
                      <Link to="/solutions">
                        <Button variant="outline" className="border-white text-white hover:bg-white hover:text-ls-slate">
                          {t(DICTIONARY.industries.viewSol)}
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Industries;