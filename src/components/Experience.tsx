import { motion } from "framer-motion";
import { Briefcase, Building2 } from "lucide-react";

export function Experience() {
    const experiences = [
        {
            role: "Full Stack Developer",
            company: "SalesBot Platform (MonoRepo)",
            period: "2023 - Present",
            description: "Architected a scalable enterprise-grade monorepo using Turborepo and Bun. Engineered a high-performance frontend with React and Vite, featuring real-time chat and dynamic dashboards.",
            tags: ["Turborepo", "React", "TanStack Query"]
        },
        {
            role: "Senior Frontend Developer",
            company: "AiSante CRM Frontend",
            period: "2022 - 2023",
            description: "Developed a comprehensive medical/health CRM system focusing on intuitive user workflows. Designed interactive data visualizations using ECharts and built a robust task management system.",
            tags: ["Redux", "Socket.io", "Fluent UI"]
        },
        {
            role: "Frontend Architect",
            company: "AiSante Web (Marketing Platform)",
            period: "2021 - 2022",
            description: "Built a cutting-edge landing page using Next.js 15 and React 19. Created immersive visual experiences with WebGL, GSAP, and Matter-js physics engine for high-fidelity animations.",
            tags: ["Next.js 15", "GSAP", "WebGL"]
        }
    ];

    return (
        <section id="experience" className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-24"
                >
                    <h2 className="text-4xl md:text-6xl font-bold text-zinc-900 dark:text-zinc-50 mb-6 tracking-tighter font-display">My Journey</h2>
                    <p className="max-w-2xl mx-auto text-xl text-zinc-600 dark:text-zinc-400 font-light">
                        A timeline of my professional growth and technical evolution.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`group relative p-8 rounded-[2.5rem] bg-white dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 shadow-2xl shadow-zinc-200/20 dark:shadow-none overflow-hidden flex flex-col ${index === 0 ? "md:col-span-2 md:row-span-1" : "md:col-span-1"
                                }`}
                        >
                            {/* Animated Background Accent */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary-500/10 transition-colors duration-500" />

                            <div className="relative flex-1">
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-primary-500 group-hover:scale-110 transition-transform duration-500">
                                            <Building2 className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">
                                                {exp.period}
                                            </p>
                                            <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                                                {exp.company}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="w-8 h-8 rounded-full border border-zinc-100 dark:border-zinc-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                                        <Briefcase className="w-3 h-3 text-zinc-400" />
                                    </div>
                                </div>

                                <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-6 tracking-tight leading-tight">
                                    {exp.role}
                                </h3>

                                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed font-light mb-8 line-clamp-3 group-hover:line-clamp-none transition-all duration-500">
                                    {exp.description}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                {exp.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1.5 rounded-xl bg-zinc-100/50 dark:bg-zinc-800/50 text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest border border-zinc-200/50 dark:border-zinc-700/50">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
