import React, { useState } from 'react';
import Layout from '../components/Layout';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import { Upload, CheckCircle, FileText, Send } from 'lucide-react';
import { useForm, SubmitHandler } from "react-hook-form";
import { useLanguage } from '../contexts/LanguageContext';
import { DICTIONARY } from '../locales/dictionary';

type FormValues = {
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  industry: string;
  productNeeded: string;
  message: string;
};

const RFQ: React.FC = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { t } = useLanguage();

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    const phoneNumber = "6281315152509";
    const message = `Halo PT Trinusa, saya ingin minta penawaran.
    
*Data Perusahaan:*
Nama Perusahaan: ${data.companyName}
Nama Kontak: ${data.contactPerson}
Email: ${data.email}
Telepon: ${data.phone}
Industri: ${data.industry}

*Detail Kebutuhan:*
Produk: ${data.productNeeded}
Pesan: ${data.message}
`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
    reset();
  };

  return (
    <Layout>
      <section className="bg-ls-slate text-white pt-40 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <SectionTitle
            title={t(DICTIONARY.rfq.title)}
            subtitle={t(DICTIONARY.rfq.subtitle)}
            light
            eyebrow={t(DICTIONARY.rfq.startProject)}
          />
        </div>
      </section>

      <section className="py-20 bg-gray-50 -mt-12 relative z-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="bg-ls-blue/5 p-4 border-b border-gray-100 flex items-center justify-center">
              <span className="text-ls-blue text-sm font-bold uppercase tracking-widest flex items-center">
                <FileText size={16} className="mr-2" />
                {t(DICTIONARY.rfq.inquiryForm)}
              </span>
            </div>

            <div className="p-8 md:p-12">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

                {/* Section 1 */}
                <div>
                  <h3 className="text-lg font-bold text-ls-slate mb-6 border-l-4 border-ls-red pl-3 uppercase">{t(DICTIONARY.rfq.form.contactInfo)}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{t(DICTIONARY.rfq.form.companyName.label)}</label>
                      <input
                        {...register("companyName", { required: t(DICTIONARY.rfq.form.companyName.error) })}
                        className={`w-full px-4 py-4 bg-gray-50 rounded border ${errors.companyName ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-ls-blue focus:border-transparent focus:bg-white transition-all`}
                        placeholder={t(DICTIONARY.rfq.form.companyName.placeholder)}
                      />
                      {errors.companyName && <p className="text-red-500 text-xs mt-1">{errors.companyName.message}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{t(DICTIONARY.rfq.form.contactPerson.label)}</label>
                      <input
                        {...register("contactPerson", { required: t(DICTIONARY.rfq.form.contactPerson.error) })}
                        className={`w-full px-4 py-4 bg-gray-50 rounded border ${errors.contactPerson ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-ls-blue focus:border-transparent focus:bg-white transition-all`}
                        placeholder={t(DICTIONARY.rfq.form.contactPerson.placeholder)}
                      />
                      {errors.contactPerson && <p className="text-red-500 text-xs mt-1">{errors.contactPerson.message}</p>}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{t(DICTIONARY.rfq.form.email.label)}</label>
                      <input
                        type="email"
                        {...register("email", { required: t(DICTIONARY.rfq.form.email.error) })}
                        className={`w-full px-4 py-4 bg-gray-50 rounded border ${errors.email ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-ls-blue focus:border-transparent focus:bg-white transition-all`}
                        placeholder="email@company.com"
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{t(DICTIONARY.rfq.form.phone.label)}</label>
                      <input
                        type="tel"
                        {...register("phone", { required: t(DICTIONARY.rfq.form.phone.error) })}
                        className={`w-full px-4 py-4 bg-gray-50 rounded border ${errors.phone ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-ls-blue focus:border-transparent focus:bg-white transition-all`}
                        placeholder="+62..."
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                    </div>
                  </div>
                </div>

                {/* Section 2 */}
                <div>
                  <h3 className="text-lg font-bold text-ls-slate mb-6 border-l-4 border-ls-red pl-3 uppercase">{t(DICTIONARY.rfq.form.projectDetails)}</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{t(DICTIONARY.rfq.form.industry.label)}</label>
                      <div className="relative">
                        <select
                          {...register("industry")}
                          className="w-full px-4 py-4 bg-gray-50 rounded border border-gray-200 focus:ring-2 focus:ring-ls-blue focus:border-transparent focus:bg-white transition-all appearance-none"
                        >
                          <option value="">{t(DICTIONARY.rfq.form.industry.placeholder)}</option>
                          <option value="Manufacturing">{t(DICTIONARY.rfq.form.industry.options.mfg)}</option>
                          <option value="Mining">{t(DICTIONARY.rfq.form.industry.options.mining)}</option>
                          <option value="EPC">{t(DICTIONARY.rfq.form.industry.options.epc)}</option>
                          <option value="Panel">{t(DICTIONARY.rfq.form.industry.options.panel)}</option>
                          <option value="Building">{t(DICTIONARY.rfq.form.industry.options.building)}</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{t(DICTIONARY.rfq.form.products.label)}</label>
                      <input
                        {...register("productNeeded", { required: t(DICTIONARY.rfq.form.products.error) })}
                        className={`w-full px-4 py-4 bg-gray-50 rounded border ${errors.productNeeded ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-ls-blue focus:border-transparent focus:bg-white transition-all`}
                        placeholder={t(DICTIONARY.rfq.form.products.placeholder)}
                      />
                      {errors.productNeeded && <p className="text-red-500 text-xs mt-1">{errors.productNeeded.message}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{t(DICTIONARY.rfq.form.message.label)}</label>
                      <textarea
                        {...register("message")}
                        rows={4}
                        className="w-full px-4 py-4 bg-gray-50 rounded border border-gray-200 focus:ring-2 focus:ring-ls-blue focus:border-transparent focus:bg-white transition-all"
                        placeholder={t(DICTIONARY.rfq.form.message.placeholder)}
                      ></textarea>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-gray-100">
                  <Button variant="primary" size="lg" fullWidth type="submit" className="shadow-xl shadow-red-500/30">
                    <Send size={18} className="mr-2" /> {t(DICTIONARY.rfq.form.submit)} (WhatsApp)
                  </Button>
                </div>

              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default RFQ;