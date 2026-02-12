import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Lightbulb, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Values = () => {
    const { t, i18n } = useTranslation();

    const values = [
        {
            title: t('values.prof_title'),
            icon: <Briefcase className="w-10 h-10 text-white" />,
            text: t('values.prof_desc')
        },
        {
            title: t('values.inn_title'),
            icon: <Lightbulb className="w-10 h-10 text-white" />,
            text: t('values.inn_desc')
        },
        {
            title: t('values.int_title'),
            icon: <ShieldCheck className="w-10 h-10 text-white" />,
            text: t('values.int_desc')
        }
    ];

    return (
        <section className="py-24 bg-gradient-to-br from-brand-blue to-[#0A1F40] relative overflow-hidden" dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>
            {/* Background elements */}
            <div className="absolute inset-0 bg-grid-white/[0.05] bg-[length:30px_30px]"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold font-heading text-white mb-4">{t('values.title')}</h2>
                    <div className="w-24 h-1 bg-accent-green mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {values.map((value, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 text-center hover:bg-white/10 transition-colors"
                        >
                            <div className="w-16 h-16 bg-gradient-to-br from-accent-blue to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                                {value.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">{value.title}</h3>
                            <p className="text-brand-light/80 italic">
                                {value.text}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Values;
