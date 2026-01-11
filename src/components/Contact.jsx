import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import BookingForm from './BookingForm';

const Contact = ({ onOpenBooking }) => {
    const { t } = useTranslation();

    return (
        <section id="contact" className="py-20 relative overflow-hidden bg-slate-900/80">
            {/* Decorative Blur */}
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px] -z-10" />

            <div className="container mx-auto px-6">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t('contact.title')}</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        {t('contact.subtitle')}
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                    {/* Contact Form */}
                    <motion.div
                        className="p-8 rounded-2xl bg-slate-800 border border-slate-700 shadow-xl"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <BookingForm />
                    </motion.div>

                    {/* Booking Info */}
                    <motion.div
                        className="space-y-8"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="p-8 rounded-2xl bg-gradient-to-br from-neon-purple/20 to-slate-800 border border-neon-purple/30">
                            <div className="flex items-start gap-4 mb-4">
                                <div className="bg-neon-purple p-3 rounded-full text-white">
                                    <Calendar size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">{t('contact.consultation_title')}</h3>
                                    <p className="text-slate-300 mt-2">
                                        {t('contact.consultation_desc')}
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={onOpenBooking}
                                className="mt-6 w-full block text-center py-3 px-6 rounded-lg bg-white text-slate-900 font-bold hover:bg-slate-200 transition-colors"
                            >
                                {t('contact.schedule')}
                            </button>
                        </div>

                        <div className="p-8 rounded-2xl bg-slate-800 border border-slate-700">
                            <h3 className="text-xl font-bold text-white mb-4">{t('contact.direct_contact')}</h3>
                            <ul className="space-y-4 text-slate-300">
                                <li className="flex items-center gap-3">
                                    <Mail className="text-neon-blue" size={20} />
                                    <a href="mailto:contact@devfolio.com" className="hover:text-white transition-colors">s.liccardo022@gmail.com</a>
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="w-5 h-5 rounded-full border-2 border-slate-500 flex items-center justify-center text-[10px] font-bold">in</span>
                                    <a href="https://www.linkedin.com/in/salvatoreliccardo08092002/" className="hover:text-white transition-colors">https://www.linkedin.com/in/salvatoreliccardo08092002/</a>
                                </li>
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
