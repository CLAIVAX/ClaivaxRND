import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Hero = () => {
    const { t, i18n } = useTranslation();
    return (
        <section id="overview" className="relative w-full flex items-center justify-center overflow-hidden bg-brand-blue pt-32 pb-24">
            {/* CSS Background (Deep Tech Aesthetic) */}
            <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
                {/* Dark Gradient Base */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#051025] via-brand-blue to-[#0A1F40]"></div>

                {/* Hex/Grid Pattern Overlay */}
                <div
                    className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                        backgroundSize: '40px 40px'
                    }}
                ></div>

                {/* Glowing Orbs */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-blue/20 rounded-full blur-[128px] animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent-magenta/10 rounded-full blur-[128px]"></div>
            </div>

            {/* Content */}
            <div className="relative z-20 text-center px-4 max-w-5xl mx-auto" dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>

                {/* Headlines */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading text-white leading-tight mb-6"
                >
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-green to-blue-400">
                        {t('hero.title_start')}
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-lg md:text-xl text-brand-light/90 max-w-3xl mx-auto mb-6 font-light"
                >
                    {t('hero.description')}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="text-md md:text-lg text-brand-light/80 max-w-2xl mx-auto"
                >
                    <div className="space-y-4">
                        <p>{t('hero.mission')}</p>
                        <p>{t('hero.vision')}</p>
                    </div>
                </motion.div>

            </div>



        </section>
    );
};

export default Hero;
