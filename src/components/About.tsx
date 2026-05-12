import { motion } from "framer-motion";
import { Code2, Layout, Smartphone, Mail, Award, Clock } from "lucide-react";

export function About() {
    const stats = [
        { label: "Years Experience", value: "5+", icon: <Clock className="w-4 h-4" /> },
        { label: "Major Projects", value: "4", icon: <Award className="w-4 h-4" /> },
        { label: "Workshops", value: "10+", icon: <Mail className="w-4 h-4" /> },
    ];

    const cards = [
        {
            icon: <Layout className="w-6 h-6" />,
            title: "UI Engineering",
            description: "Crafting beautiful, accessible interfaces with modern CSS.",
        },
        {
            icon: <Code2 className="w-6 h-6" />,
            title: "React & TS",
            description: "Building scalable and type-safe frontend apps.",
        },
    ];

    return (
        <section id="about" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left: Visuals */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <div className="relative z-10 rounded-[2rem] overflow-hidden aspect-square max-w-md mx-auto shadow-2xl border-4 border-white dark:border-zinc-800">
                            <img 
                                src="/smit_panchal_avatar_1777899426163.png" 
                                alt="Utsav" 
                                className="w-full h-full object-cover"
                            />
                        </div>
                        
                        {/* Decorative floating elements */}
                        <motion.div 
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-6 -right-6 glass p-4 rounded-2xl shadow-xl z-20 hidden sm:block"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600">
                                    <Code2 className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Expertise</p>
                                    <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">React Specialist</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div 
                            animate={{ y: [0, 15, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute -bottom-6 -left-6 glass p-4 rounded-2xl shadow-xl z-20 hidden sm:block"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600">
                                    <Smartphone className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Focus</p>
                                    <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">Pixel Perfect</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Background glow */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary-500/10 rounded-full blur-[100px] -z-10" />
                    </motion.div>

                    {/* Right: Content */}
                    <div className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-50 mb-6 tracking-tight">
                                Crafting Digital <span className="text-primary-600">Masterpieces</span>
                            </h2>
                            <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed font-light mb-8">
                                I am a passionate Frontend Developer dedicated to building high-performance, visually stunning web applications. 
                                With a background in design and engineering, I create seamless digital experiences that solve real-world problems.
                            </p>

                            <div className="grid grid-cols-3 gap-4 mb-10">
                                {stats.map((stat) => (
                                    <div key={stat.label} className="text-center p-4 rounded-2xl bg-zinc-100/50 dark:bg-zinc-900/50 border border-zinc-200/50 dark:border-zinc-800/50">
                                        <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-1">{stat.value}</div>
                                        <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">{stat.label}</div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-wrap gap-4">
                                {cards.map((card) => (
                                    <div key={card.title} className="flex-1 min-w-[200px] p-6 rounded-2xl glass transition-all hover:translate-y-[-4px]">
                                        <div className="text-primary-600 mb-4">{card.icon}</div>
                                        <h3 className="font-bold text-zinc-900 dark:text-zinc-50 mb-2">{card.title}</h3>
                                        <p className="text-sm text-zinc-600 dark:text-zinc-400">{card.description}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
