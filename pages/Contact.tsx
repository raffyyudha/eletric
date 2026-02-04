import React from 'react';
import Layout from '../components/Layout';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { COMPANY_INFO } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import { DICTIONARY } from '../locales/dictionary';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  return (
    <Layout>
      <section className="bg-ls-slate text-white pt-40 pb-32">
        <div className="container mx-auto px-6 text-center">
          <SectionTitle
            title={t(DICTIONARY.contact.title)}
            subtitle={t(DICTIONARY.contact.subtitle)}
            light
            eyebrow={t(DICTIONARY.contact.title)}
          />
        </div>
      </section>

      <section className="bg-gray-100 relative pb-20">
        <div className="container mx-auto px-6 -mt-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Info Card */}
            <div className="bg-white p-10 rounded-xl shadow-2xl lg:col-span-1 border-t-4 border-ls-red">
              <h3 className="text-2xl font-display font-bold text-ls-slate mb-8">{t(DICTIONARY.contact.headOffice)}</h3>
              <div className="space-y-8">
                <div className="flex">
                  <MapPin className="text-ls-red mt-1 mr-4 shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold text-ls-slate text-sm uppercase tracking-wide mb-1">{t(DICTIONARY.contact.location)}</h4>
                    <p className="text-gray-600 leading-relaxed">{COMPANY_INFO.addressHead}</p>
                  </div>
                </div>
                <div className="flex">
                  <Phone className="text-ls-red mt-1 mr-4 shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold text-ls-slate text-sm uppercase tracking-wide mb-1">{t(DICTIONARY.contact.phone)}</h4>
                    <p className="text-gray-600">{COMPANY_INFO.phoneMain}</p>
                    <p className="text-gray-500 text-sm mt-1">{COMPANY_INFO.phoneMobile1}</p>
                  </div>
                </div>
                <div className="flex">
                  <Mail className="text-ls-red mt-1 mr-4 shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold text-ls-slate text-sm uppercase tracking-wide mb-1">{t(DICTIONARY.contact.email)}</h4>
                    <p className="text-gray-600">{COMPANY_INFO.email}</p>
                  </div>
                </div>
                <div className="flex">
                  <Clock className="text-ls-red mt-1 mr-4 shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold text-ls-slate text-sm uppercase tracking-wide mb-1">{t(DICTIONARY.contact.hours)}</h4>
                    <p className="text-gray-600">{t(DICTIONARY.common.hours || { id: 'Senin-Jumat: 08:30 - 17:30', en: 'Mon-Fri: 08:30 - 17:30' })}</p>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <a href={COMPANY_INFO.whatsappUrl} target="_blank" rel="noreferrer">
                  <Button variant="primary" fullWidth>{t(DICTIONARY.contact.chatWhatsapp)}</Button>
                </a>
              </div>
            </div>

            {/* Map */}
            <div className="bg-gray-300 rounded-xl shadow-xl overflow-hidden lg:col-span-2 min-h-[500px] relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.427845667389!2d106.6085!3d-6.2071!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTInMjUuNiJTIDEwNsKwMzYnMzAuNiJF!5e0!3m2!1sen!2sid!4v1629440000000!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(1) contrast(1.2) opacity(0.8)' }}
                allowFullScreen={true}
                loading="lazy"
                title="Office Location"
                className="absolute inset-0"
              ></iframe>
              <div className="absolute top-4 right-4 bg-white p-4 shadow-lg rounded max-w-xs">
                <p className="text-xs font-bold text-ls-slate uppercase">{t(DICTIONARY.contact.surabayaBranch)}</p>
                <p className="text-xs text-gray-500 mt-1">{COMPANY_INFO.addressSurabaya}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;