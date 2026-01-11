import React from 'react';
import { motion } from 'framer-motion';
import { Zap, ShieldCheck, Clock, Rocket } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Advantages = () => {
    const { t } = useTranslation();

    const advantages = [
        {
            icon: <Rocket className="w-8 h-8 text-neon-blue" />,
            title: t('advantages.fast_delivery'),
            description: t('advantages.fast_delivery_desc')
        },
        {
            icon: <ShieldCheck className="w-8 h-8 text-neon-purple" />,
            title: t('advantages.clean_code'),
            description: t('advantages.clean_code_desc')
        },
        {
            icon: <Zap className="w-8 h-8 text-yellow-400" />,
            title: t('advantages.high_perf'),
            description: t('advantages.high_perf_desc')
        },
        {
            icon: <Clock className="w-8 h-8 text-emerald-400" />,
            title: t('advantages.support'),
            description: t('advantages.support_desc')
        }
    ];

    return (
        <section id="advantages" className="py-20 bg-slate-900/50 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t('advantages.title')}</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        {t('advantages.subtitle')}
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {advantages.map((adv, index) => (
                        <motion.div
                            key={index}
                            className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-neon-blue/50 transition-all hover:shadow-lg hover:shadow-neon-blue/10 group"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div className="bg-slate-900 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                {adv.icon}
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">{adv.title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">{adv.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Advantages;
