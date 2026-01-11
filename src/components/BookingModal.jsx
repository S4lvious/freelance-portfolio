import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import BookingForm from './BookingForm';

const BookingModal = ({ isOpen, onClose }) => {
    const { t } = useTranslation();

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
                    />

                    {/* Modal Container with Flexbox Centering */}
                    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="w-full max-w-lg pointer-events-auto"
                        >
                            <div className="bg-slate-800 rounded-2xl border border-slate-700 shadow-2xl relative max-h-[90vh] overflow-y-auto custom-scrollbar">
                                <button
                                    onClick={onClose}
                                    className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors p-1"
                                >
                                    <X size={24} />
                                </button>

                                <div className="p-6">
                                    <h3 className="text-2xl font-bold text-white mb-2">{t('contact.title')}</h3>
                                    <p className="text-slate-400 mb-6 text-sm">{t('contact.subtitle')}</p>

                                    <BookingForm onSuccess={() => setTimeout(onClose, 2000)} />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
};

export default BookingModal;
