import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Hero = () => {
    const { t } = useTranslation();

    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-20 right-0 w-72 h-72 bg-neon-blue/20 rounded-full blur-[100px] -z-10" />
            <div className="absolute bottom-20 left-0 w-96 h-96 bg-neon-purple/20 rounded-full blur-[120px] -z-10" />

            <div className="container mx-auto px-6 z-10">
                <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">

                    {/* Text Content */}
                    <div className="md:w-1/2 text-center md:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className="inline-block py-1 px-3 rounded-full bg-slate-800 border border-slate-700 text-sm text-neon-blue font-medium mb-6">
                                {t('hero.badge')}
                            </span>
                        </motion.div>

                        <motion.h1
                            className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            {t('hero.title_1')} <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">
                                {t('hero.title_2')}
                            </span>
                        </motion.h1>

                        <motion.p
                            className="text-slate-400 text-lg md:text-xl mb-10 max-w-lg mx-auto md:mx-0"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            {t('hero.subtitle')}
                        </motion.p>

                        <motion.div
                            className="flex flex-col sm:flex-row justify-center md:justify-start items-center gap-4"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                        >
                            <a
                                href="#projects"
                                className="px-8 py-3 rounded-full bg-neon-blue text-white font-semibold hover:bg-blue-600 transition-all flex items-center gap-2 shadow-lg shadow-neon-blue/25"
                            >
                                {t('hero.view_projects')} <ArrowRight size={18} />
                            </a>
                            <a
                                href="#contact"
                                className="px-8 py-3 rounded-full bg-slate-800 text-white font-semibold hover:bg-slate-700 transition-all border border-slate-700"
                            >
                                {t('hero.contact_me')}
                            </a>
                        </motion.div>

                        <motion.div
                            className="mt-12 flex justify-center md:justify-start gap-6 text-slate-500"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                        >
                            <a href="#" className="hover:text-white transition-colors"><Github size={24} /></a>
                            <a href="#" className="hover:text-white transition-colors"><Linkedin size={24} /></a>
                            <a href="#" className="hover:text-white transition-colors"><Mail size={24} /></a>
                        </motion.div>
                    </div>

                    {/* Image Content */}
                    <div className="md:w-1/2 flex justify-center relative">
                        <motion.div
                            className="relative w-64 h-64 md:w-96 md:h-96"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            {/* Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-neon-blue/30 to-neon-purple/30 rounded-full blur-3xl animate-pulse"></div>

                            {/* Image Frame */}
                            <div className="relative w-full h-full rounded-full p-2 border-2 border-slate-700/50 bg-slate-900/50 backdrop-blur-sm">
                                <img
                                    src="/profile.png"
                                    alt="Salvatore Liccardo"
                                    className="w-full h-full object-cover rounded-full border-4 border-slate-800 shadow-2xl"
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = 'https://ui-avatars.com/api/?name=Salvatore+Liccardo&background=0f172a&color=38bdf8&size=512';
                                    }}
                                />
                            </div>

                            {/* Floating Elements (Decorations) */}
                            <motion.div
                                className="absolute -top-4 -right-4 bg-slate-800 p-3 rounded-xl border border-slate-700 shadow-lg"
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
                            >
                                <span className="text-2xl">🚀</span>
                            </motion.div>
                            <motion.div
                                className="absolute bottom-4 -left-4 bg-slate-800 p-3 rounded-xl border border-slate-700 shadow-lg"
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", delay: 1 }}
                            >
                                <span className="text-2xl">💻</span>
                            </motion.div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
