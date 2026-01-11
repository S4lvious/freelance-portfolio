import React, { useState } from 'react';
import { Calendar, Send, Loader, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useTranslation } from 'react-i18next';

const BookingForm = ({ onSuccess, className = "" }) => {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null);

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
            if (onSuccess) onSuccess();
        } catch (error) {
            console.error('Error submitting form:', error);
            setStatus('error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className={`space-y-6 ${className}`}>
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
    );
};

export default BookingForm;
