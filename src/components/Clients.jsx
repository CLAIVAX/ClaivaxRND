import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Factory, Building2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Clients = () => {
    const { t, i18n } = useTranslation();
    const clients = [
        {
            title: t('clients.client1_title'),
            icon: <Globe className="w-10 h-10 text-blue-400" />,
            description: t('clients.client1_desc')
        },
        {
            title: t('clients.client2_title'),
            icon: <Factory className="w-10 h-10 text-accent-orange" />,
            description: t('clients.client2_desc')
        },
        {
            title: t('clients.client3_title'),
            icon: <Building2 className="w-10 h-10 text-accent-green" />,
            description: t('clients.client3_desc')
        }
    ];

    return (
        <section id="clients" className="py-24 bg-[#051025] relative" dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold font-heading text-white mb-4">{t('clients.title')}</h2>
                    <p className="text-xl text-brand-light/70 max-w-3xl mx-auto">
                        {t('clients.subtitle')}
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {clients.map((client, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="bg-white/5 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 text-center border border-white/5"
                        >
                            <div className="w-20 h-20 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                                {client.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">{client.title}</h3>
                            <p className="text-brand-light/80 leading-relaxed">
                                {client.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Clients;
