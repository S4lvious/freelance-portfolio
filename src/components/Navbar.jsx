import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code, Menu, X, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Navbar = ({ onOpenBooking }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { t, i18n } = useTranslation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
    };

    const navLinks = [
        { name: t('nav.home'), href: '#home' },
        { name: t('nav.advantages'), href: '#advantages' },
        { name: t('nav.projects'), href: '#projects' },
        { name: t('nav.contact'), href: '#contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/80 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <a href="#" className="flex items-center space-x-2 text-2xl font-bold text-white group">
                    <Code className="text-neon-blue group-hover:rotate-12 transition-transform" />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">Salvatore Liccardo</span>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-slate-300 hover:text-neon-blue transition-colors text-sm font-medium"
                        >
                            {link.name}
                        </a>
                    ))}

                    {/* Language Switcher */}
                    <div className="flex items-center space-x-2 border-l border-slate-700 pl-4">
                        <button
                            onClick={() => changeLanguage('en')}
                            className={`text-xs font-bold ${i18n.language === 'en' ? 'text-neon-blue' : 'text-slate-500 hover:text-white'}`}
                        >
                            EN
                        </button>
                        <span className="text-slate-700">/</span>
                        <button
                            onClick={() => changeLanguage('it')}
                            className={`text-xs font-bold ${i18n.language === 'it' ? 'text-neon-blue' : 'text-slate-500 hover:text-white'}`}
                        >
                            IT
                        </button>
                    </div>

                    <button
                        onClick={onOpenBooking}
                        className="px-5 py-2 rounded-full bg-neon-blue/10 text-neon-blue hover:bg-neon-blue hover:text-white transition-all text-sm font-semibold border border-neon-blue/20"
                    >
                        {t('nav.book_call')}
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden absolute top-full left-0 w-full bg-slate-900/95 backdrop-blur-lg border-b border-slate-800 p-6 flex flex-col space-y-4"
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-slate-300 hover:text-white text-lg font-medium"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <button
                        onClick={() => { onOpenBooking(); setIsOpen(false); }}
                        className="w-full py-2 rounded-lg bg-neon-blue/10 text-neon-blue hover:bg-neon-blue hover:text-white text-center font-semibold"
                    >
                        {t('nav.book_call')}
                    </button>
                    <div className="flex items-center gap-4 py-2 border-t border-slate-800 mt-2 pt-4">
                        <Globe size={18} className="text-slate-400" />
                        <button onClick={() => changeLanguage('en')} className={i18n.language === 'en' ? 'text-neon-blue' : 'text-slate-300'}>English</button>
                        <button onClick={() => changeLanguage('it')} className={i18n.language === 'it' ? 'text-neon-blue' : 'text-slate-300'}>Italiano</button>
                    </div>
                </motion.div>
            )}
        </nav>
    );
};

export default Navbar;
