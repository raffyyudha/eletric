import React from 'react';
import Layout from '../components/Layout';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import { PRODUCTS } from '../constants';
import { Download, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { useLanguage } from '../contexts/LanguageContext';
import { DICTIONARY } from '../locales/dictionary';

const Products: React.FC = () => {
  const { t } = useLanguage();
  return (
    <Layout>
      <section className="bg-gray-50 pt-40 pb-20">
        <div className="container mx-auto px-6">
          <SectionTitle
            title={t(DICTIONARY.products.title)}
            subtitle={t(DICTIONARY.products.subtitle)}
            eyebrow={t(DICTIONARY.products.eyebrow)}
          />

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-16">
            <button className="px-6 py-2 bg-ls-blue text-white rounded text-sm font-bold shadow-lg shadow-blue-500/30 uppercase tracking-wide">{t(DICTIONARY.products.filters.all)}</button>
            {[
              { key: 'breakers', label: t(DICTIONARY.products.filters.breakers) },
              { key: 'drives', label: t(DICTIONARY.products.filters.drives) },
              { key: 'contactors', label: t(DICTIONARY.products.filters.contactors) },
              { key: 'switchgear', label: t(DICTIONARY.products.filters.switchgear) },
              { key: 'relays', label: t(DICTIONARY.products.filters.relays) }
            ].map((cat) => (
              <button key={cat.key} className="px-6 py-2 bg-white text-gray-600 hover:text-ls-blue hover:bg-blue-50 rounded text-sm font-bold uppercase tracking-wide border border-gray-200 transition-all">
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group flex flex-col">
                {/* Image Area */}
                <div className="h-64 bg-white p-8 relative flex items-center justify-center border-b border-gray-50">
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-2 py-1 bg-gray-100 text-ls-slate text-[10px] font-bold uppercase tracking-wider rounded-sm border border-gray-200">
                      {t(product.category)}
                    </span>
                  </div>
                  <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500" />
                </div>

                {/* Content Area */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-display font-bold text-ls-slate mb-2 group-hover:text-ls-blue transition-colors">{product.name}</h3>
                  <p className="text-gray-500 text-sm mb-6 line-clamp-2 leading-relaxed">
                    {t(product.description)}
                  </p>

                  <div className="mt-auto space-y-3">
                    <div className="w-full h-px bg-gray-100"></div>
                    <ul className="text-xs text-gray-400 space-y-1">
                      {product.features.slice(0, 2).map((f, i) => (
                        <li key={i} className="flex items-center"><ChevronRight size={10} className="text-ls-red mr-1" /> {t(f)}</li>
                      ))}
                    </ul>
                    <div className="pt-4 flex gap-3">
                      <Link to="/rfq" className="flex-1">
                        <Button variant="outline" size="sm" fullWidth className="text-xs">{t(DICTIONARY.common.getQuote)}</Button>
                      </Link>
                      <button className="px-3 py-2 border border-gray-200 rounded text-gray-400 hover:text-ls-blue hover:border-ls-blue transition-colors" title={t(DICTIONARY.products.download)}>
                        <Download size={16} />
                      </button>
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

export default Products;