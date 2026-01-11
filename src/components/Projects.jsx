import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Loader } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useTranslation } from 'react-i18next';

const Projects = () => {
    const { t } = useTranslation();
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const { data, error } = await supabase
                    .from('projects')
                    .select('*')
                    .order('id', { ascending: false });

                if (error || !data || data.length === 0) {
                    setProjects([
                        {
                            id: 1,
                            title: 'E-Commerce Dashboard',
                            description: 'A comprehensive dashboard for managing products, orders, and customer analytics.',
                            image_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
                            tags: ['React', 'Tailwind', 'Recharts'],
                            live_url: '#',
                            repo_url: '#'
                        },
                        {
                            id: 2,
                            title: 'SaaS Landing Page',
                            description: 'High-converting landing page with modern animations and fast load times.',
                            image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
                            tags: ['Next.js', 'Framer Motion', 'Stripe'],
                            live_url: '#',
                            repo_url: '#'
                        },
                        {
                            id: 3,
                            title: 'AI Content Generator',
                            description: 'An AI-powered application that helps users generate blog posts and social media captions.',
                            image_url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
                            tags: ['OpenAI API', 'React', 'Node.js'],
                            live_url: '#',
                            repo_url: '#'
                        }
                    ]);
                } else {
                    setProjects(data);
                }
            } catch (error) {
                console.error('Error fetching projects:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    return (
        <section id="projects" className="py-20">
            <div className="container mx-auto px-6">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t('projects.title')}</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        {t('projects.subtitle')}
                    </p>
                </motion.div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader className="animate-spin text-neon-blue w-10 h-10" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                className="group rounded-2xl overflow-hidden bg-slate-800 border border-slate-700 hover:border-neon-blue/50 transition-all hover:shadow-xl hover:shadow-neon-blue/10"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <div className="h-48 overflow-hidden relative">
                                    <img
                                        src={project.image_url}
                                        alt={project.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                        <a href={project.live_url} className="p-2 bg-white rounded-full text-slate-900 hover:bg-neon-blue hover:text-white transition-colors" title="View Live"><ExternalLink size={20} /></a>
                                        <a href={project.repo_url} className="p-2 bg-white rounded-full text-slate-900 hover:bg-neon-blue hover:text-white transition-colors" title="View Code"><Github size={20} /></a>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                                    <p className="text-slate-400 text-sm mb-4 line-clamp-3">{project.description}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {/* Safe checks for tags */}
                                        {Array.isArray(project.tags) ? project.tags.map(tag => (
                                            <span key={tag} className="text-xs font-medium px-2 py-1 rounded-md bg-slate-700 text-neon-blue">
                                                {tag}
                                            </span>
                                        )) : (
                                            project.tags && typeof project.tags === 'string' && project.tags.split(',').map(tag => (
                                                <span key={tag} className="text-xs font-medium px-2 py-1 rounded-md bg-slate-700 text-neon-blue">
                                                    {tag.replace(/[{}"\\]/g, '').trim()}
                                                </span>
                                            ))
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Projects;
