import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Mail, Send, Loader, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useTranslation } from 'react-i18next';

const Contact = () => {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null); // 'success' | 'error' | null

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus(null);

        try {
            const { error } = await supabase
                .from('appointments')
                .insert([
                    {
                        name: formData.name,
                        email: formData.email,
                        phone: formData.phone,
                        date: new Date(formData.date).toISOString(),
                        message: formData.message
                    }
                ]);

            if (error) throw error;

            setStatus('success');
            setFormData({ name: '', email: '', phone: '', date: '', message: '' });
        } catch (error) {
            console.error('Error submitting form:', error);
            setStatus('error');
        } finally {
            setLoading(false);
        }
    };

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
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {status === 'success' && (
                                <div className="p-4 bg-emerald-500/20 text-emerald-300 rounded-lg flex items-center gap-2">
                                    <CheckCircle size={20} /> {t('contact.success')}
                                </div>
                            )}
                            {status === 'error' && (
                                <div className="p-4 bg-red-500/20 text-red-300 rounded-lg">
                                    {t('contact.error')}
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">{t('contact.name')}</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-600 text-white focus:ring-2 focus:ring-neon-blue focus:border-transparent transition-all outline-none"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-2">{t('contact.phone')}</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-600 text-white focus:ring-2 focus:ring-neon-blue focus:border-transparent transition-all outline-none"
                                        placeholder="+1 (555) 000-0000"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">{t('contact.email')}</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-600 text-white focus:ring-2 focus:ring-neon-blue focus:border-transparent transition-all outline-none"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="date" className="block text-sm font-medium text-slate-300 mb-2">{t('contact.date')}</label>
                                <input
                                    type="datetime-local"
                                    id="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-600 text-white focus:ring-2 focus:ring-neon-blue focus:border-transparent transition-all outline-none [color-scheme:dark]"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">{t('contact.message')}</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="4"
                                    className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-600 text-white focus:ring-2 focus:ring-neon-blue focus:border-transparent transition-all outline-none resize-none"
                                    placeholder={t('contact.description')}
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3 px-6 rounded-lg bg-neon-blue text-white font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? <Loader className="animate-spin" size={18} /> : <><Send size={18} /> {t('contact.book')}</>}
                            </button>
                        </form>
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
                            <a
                                href="#"
                                className="mt-6 w-full block text-center py-3 px-6 rounded-lg bg-white text-slate-900 font-bold hover:bg-slate-200 transition-colors"
                            >
                                {t('contact.schedule')}
                            </a>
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
