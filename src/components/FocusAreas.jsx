import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Brain, Cloud, Presentation as PresentationIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const FocusAreas = () => {
    const { t, i18n } = useTranslation();
    const areas = [
        {
            title: t('focus_areas.area1_title'),
            icon: <Cpu className="w-12 h-12 text-accent-magenta" />,
            description: t('focus_areas.area1_desc')
        },
        {
            title: t('focus_areas.area2_title'),
            icon: <Brain className="w-12 h-12 text-blue-400" />,
            description: t('focus_areas.area2_desc')
        },
        {
            title: t('focus_areas.area3_title'),
            icon: <Cloud className="w-12 h-12 text-accent-green" />,
            description: t('focus_areas.area3_desc')
        },
        {
            title: t('focus_areas.area4_title'),
            icon: <PresentationIcon className="w-12 h-12 text-accent-orange" />,
            description: t('focus_areas.area4_desc')
        }
    ];

    return (
        <section id="focus-areas" className="py-24 bg-brand-blue relative" dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold font-heading text-white mb-4">{t('focus_areas.title')}</h2>
                    <div className="w-24 h-1 bg-accent-orange mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {areas.map((area, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="bg-brand-blue/50 border border-white/10 rounded-2xl p-8 hover:bg-white/5 transition-all duration-300 hover:shadow-2xl hover:border-accent-magenta/30 group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 rtl:right-auto rtl:left-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                {area.icon}
                            </div>
                            <div className="mb-6 bg-white/5 w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                {area.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4 group-hover:text-accent-orange transition-colors duration-300">{area.title}</h3>
                            <p className="text-brand-light/80 text-sm leading-relaxed">
                                {area.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FocusAreas;
