import React from 'react';
import { motion } from 'framer-motion';
import { Server, Grid, Activity } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Prototypes = () => {
    const { t, i18n } = useTranslation();
    const prototypes = [
        {
            title: t('prototypes.proto1_title'),
            icon: <Server className="w-8 h-8 text-accent-orange" />,
            details: [
                t('prototypes.proto1_detail1'),
                t('prototypes.proto1_detail2')
            ]
        },
        {
            title: t('prototypes.proto2_title'),
            icon: <Grid className="w-8 h-8 text-accent-blue" />,
            details: [
                t('prototypes.proto2_detail1'),
                t('prototypes.proto2_detail2')
            ]
        },
        {
            title: t('prototypes.proto3_title'),
            icon: <Activity className="w-8 h-8 text-accent-magenta" />,
            details: [
                t('prototypes.proto3_detail1'),
                t('prototypes.proto3_detail2')
            ]
        }
    ];

    return (
        <section id="prototypes" className="py-24 bg-brand-blue relative" dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-12 border-l-4 border-accent-magenta pl-6 rtl:border-l-0 rtl:border-r-4 rtl:pl-0 rtl:pr-6"
                >
                    <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-2">{t('prototypes.title')}</h2>
                    <p className="text-brand-light/70 text-lg">{t('prototypes.subtitle')}</p>
                </motion.div>

                <div className="space-y-8">
                    {prototypes.map((proto, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="bg-gradient-to-r from-brand-blue to-accent-blue/10 border border-white/10 rounded-lg p-6 md:p-8 hover:border-accent-orange/50 transition-colors"
                        >
                            <div className="flex flex-col md:flex-row gap-6">
                                <div className="flex-shrink-0">
                                    <div className="w-16 h-16 bg-white/5 rounded-lg flex items-center justify-center">
                                        {proto.icon}
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-4">{proto.title}</h3>
                                    <ul className="space-y-3">
                                        {proto.details.map((detail, idx) => (
                                            <li key={idx} className="flex items-start text-brand-light/80">
                                                <span className="mr-3 text-accent-green mt-1 rtl:ml-3 rtl:mr-0">✔</span>
                                                {detail}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Prototypes;
