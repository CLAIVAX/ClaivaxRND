import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const RNDContact = () => {
    const { t, i18n } = useTranslation();
    const [formData, setFormData] = useState({
        name: '',
        tel: '',
        email: '',
        subject: 'Next-Gen Telecom R&D',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await addDoc(collection(db, "mail"), {
                ...formData,
                tel: formData.tel || 'N/A',
                timestamp: serverTimestamp()
            });

            setSubmitSuccess(true);
            setTimeout(() => setSubmitSuccess(false), 5000);
            setFormData({
                name: '',
                tel: '',
                email: '',
                subject: 'Next-Gen Telecom R&D',
                message: ''
            });
        } catch (error) {
            console.error("Error adding document: ", error);
            alert("An error occurred. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-brand-blue min-h-screen text-white flex flex-col">
            <Navbar />

            <main className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 mt-20">
                <div className="max-w-6xl w-full bg-brand-blue/50 backdrop-blur-lg rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col md:flex-row">

                    {/* Left: Info */}
                    <div className="md:w-5/12 bg-gradient-to-br from-accent-magenta/20 to-brand-blue p-8 flex flex-col justify-between relative overflow-hidden" dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>

                        {/* Decorative Circles */}
                        <div className="absolute top-0 left-0 w-64 h-64 bg-accent-magenta/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent-orange/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

                        <div className="relative z-10">
                            <h2 className="text-3xl font-heading font-bold mb-6">{t('contact.title')}</h2>
                            <p className="text-brand-light/80 mb-8">
                                {t('contact.subtitle')}
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-center space-x-4">
                                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-accent-green">
                                        <Mail size={20} />
                                    </div>
                                    <span>rnd@claivax.com</span>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-blue-400">
                                        <Phone size={20} />
                                    </div>
                                    <span>+213 28 157 531</span>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-accent-orange">
                                        <MapPin size={20} />
                                    </div>
                                    <span>1610 Djisr Kasentina 16064 Alger</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Form */}
                    <div className="md:w-7/12 p-8 md:p-10" dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>
                        <h3 className="text-xl font-heading mb-6 text-brand-light">{t('contact.form_title')}</h3>
                        <form onSubmit={handleSubmit} className="space-y-5">

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-1">{t('contact.name_label')}</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-orange focus:ring-1 focus:ring-accent-orange transition-all"
                                        placeholder={t('contact.name_placeholder')}
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-1">{t('contact.email_label')}</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-orange focus:ring-1 focus:ring-accent-orange transition-all"
                                        placeholder={t('contact.email_placeholder')}
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="tel" className="block text-sm font-medium text-gray-400 mb-1">{t('contact.phone_label')}</label>
                                    <input
                                        type="tel"
                                        id="tel"
                                        name="tel"
                                        value={formData.tel}
                                        onChange={handleChange}
                                        className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-orange focus:ring-1 focus:ring-accent-orange transition-all"
                                        placeholder={t('contact.phone_placeholder')}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-gray-400 mb-1">{t('contact.subject_label')}</label>
                                <div className="relative">
                                    <select
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:border-accent-orange focus:ring-1 focus:ring-accent-orange transition-all"
                                    >
                                        <option className="bg-brand-blue" value="Next-Gen Telecom R&D">{t('contact.subjects.telecom_rnd')}</option>
                                        <option className="bg-brand-blue" value="Specialized AI Development">{t('contact.subjects.ai_dev')}</option>
                                        <option className="bg-brand-blue" value="Custom IT Ecosystems">{t('contact.subjects.it_ecosystems')}</option>
                                        <option className="bg-brand-blue" value="Strategic Consulting & Training">{t('contact.subjects.consulting')}</option>
                                        <option className="bg-brand-blue" value="Other">{t('contact.subjects.other')}</option>
                                    </select>
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-1">{t('contact.message_label')}</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="4"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-orange focus:ring-1 focus:ring-accent-orange transition-all"
                                    placeholder={t('contact.message_placeholder')}
                                    required
                                ></textarea>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                disabled={isSubmitting}
                                className={`w-full bg-gradient-to-r from-accent-orange to-red-500 text-white font-bold py-4 rounded-lg shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                <Send size={20} />
                                {isSubmitting ? t('contact.sending') : t('contact.send_button')}
                            </motion.button>
                            {submitSuccess && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-4 bg-accent-green/20 border border-accent-green/50 rounded-lg text-green-300 text-center"
                                >
                                    {t('contact.success_message')}
                                </motion.div>
                            )}
                        </form>
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    );
};

export default RNDContact;
