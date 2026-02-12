import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import logoWhite from '../../assets/Logo2 White.svg';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { t, i18n } = useTranslation();
    const location = useLocation();

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        // Keep global layout LTR, apply RTL locally where needed
        document.dir = 'ltr';
    };

    const languages = [
        { code: 'ar', name: 'العربية' },
        { code: 'tz', name: 'Tamazight' },
        { code: 'fr', name: 'Français' },
        { code: 'en', name: 'English' }
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: t('navbar.overview'), path: '/#overview' },
        { name: t('navbar.focus_areas'), path: '/#focus-areas' },
        { name: t('navbar.products'), path: '/#prototypes' },
        { name: t('navbar.customers'), path: '/#clients' },
        { name: t('navbar.contact'), path: '/contact' },
    ];

    const navbarBg = !isScrolled ? 'bg-transparent' : 'bg-[#051025] shadow-lg';

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${navbarBg}`} dir="ltr">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Logo - Points to RND Home */}
                    <Link to="/" className="flex-shrink-0 flex items-center" dir="ltr">
                        <img src={logoWhite} alt="Claivax Logo" className="h-10 w-auto" />
                        <span className="ml-2 text-white font-heading font-bold text-xl tracking-wide">CLAIVAX <span className="text-accent-blue font-light">RND</span></span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="text-white hover:text-accent-green transition-colors duration-200 font-medium text-sm uppercase tracking-wider"
                            >
                                {link.name}
                            </Link>
                        ))}

                        {/* Language Switcher Desktop */}
                        <div className="relative group ml-4">
                            <button className="flex items-center text-white hover:text-accent-green transition-colors py-2">
                                <Globe size={20} className="mr-1" />
                                <span className="uppercase text-sm font-medium">{i18n.language?.split('-')[0] || 'en'}</span>
                            </button>
                            <div className="absolute right-0 mt-0 w-32 bg-[#051025] border border-white/10 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-right">
                                <div className="py-1">
                                    {languages.map((lang) => (
                                        <button
                                            key={lang.code}
                                            onClick={() => changeLanguage(lang.code)}
                                            className={`block w-full text-left px-4 py-2 text-sm text-white hover:bg-white/10 ${i18n.language === lang.code ? 'text-accent-green font-bold' : ''}`}
                                        >
                                            {lang.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-white focus:outline-none"
                        >
                            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-[#051025] absolute w-full px-4 pt-2 pb-6 shadow-xl border-t border-white/10">
                    <div className="flex flex-col space-y-4 mt-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-white hover:text-accent-green font-medium text-lg"
                            >
                                {link.name}
                            </Link>
                        ))}

                        {/* Language Switcher Mobile */}
                        <div className="pt-4 border-t border-white/10">
                            <div className="flex space-x-4">
                                {languages.map((lang) => (
                                    <button
                                        key={lang.code}
                                        onClick={() => {
                                            changeLanguage(lang.code);
                                            setIsMobileMenuOpen(false);
                                        }}
                                        className={`text-white text-sm px-3 py-1 rounded border border-white/20 ${i18n.language?.split('-')[0] === lang.code ? 'bg-white/10 text-accent-green border-accent-green' : ''}`}
                                    >
                                        {lang.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
