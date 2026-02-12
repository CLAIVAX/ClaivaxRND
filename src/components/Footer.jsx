import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Facebook, Youtube } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import logoWhite from '../../assets/Logo2 White.svg';

const Footer = () => {
    const { t } = useTranslation();
    return (
        <footer className="relative z-10 bg-black text-white py-12 border-t border-white/10" dir="ltr">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 items-center bg-black/50 p-6 rounded-2xl border border-white/5">
                    {/* Brand */}
                    <div className="flex items-center justify-center md:justify-start">
                        <Link to="/" className="flex items-center" dir="ltr">
                            <img src={logoWhite} alt="Claivax Logo" className="h-8 w-auto opacity-90" />
                            <span className="ml-2 font-heading font-bold text-lg tracking-wider">CLAIVAX <span className="text-accent-blue font-light">RND</span></span>
                        </Link>
                    </div>

                    {/* Links */}
                    <div className="relative z-20 flex space-x-6 lg:space-x-8 justify-center whitespace-nowrap">
                        <Link to="/#overview" className="text-gray-400 hover:text-white transition-colors">{t('footer.overview')}</Link>
                        <Link to="/#focus-areas" className="text-gray-400 hover:text-white transition-colors">{t('footer.focus_areas')}</Link>
                        <Link to="/#prototypes" className="text-gray-400 hover:text-white transition-colors">{t('footer.products')}</Link>
                        <Link to="/#clients" className="text-gray-400 hover:text-white transition-colors">{t('footer.customers')}</Link>
                        <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">{t('footer.contact')}</Link>
                    </div>

                    {/* Socials */}
                    <div className="flex space-x-4 justify-center md:justify-end">
                        <a href="https://www.linkedin.com/company/claivax" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent-blue transition-colors"><Linkedin size={20} /></a>
                        <a href="https://www.facebook.com/claivax.fb/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 transition-colors"><Facebook size={20} /></a>
                        <a href="https://www.youtube.com/@CLAIVAX" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-500 transition-colors"><Youtube size={20} /></a>
                    </div>
                </div>

                <div className="text-center mt-8 text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} {t('footer.rights_reserved')}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
