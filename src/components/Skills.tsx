import { motion, type Variants } from "framer-motion";
import { Globe, Database, Palette, Cpu } from "lucide-react";

export function Skills() {
    const skillCategories = [
        {
            title: "Frontend Development",
            icon: <Globe className="w-5 h-5" />,
            skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
            color: "from-blue-500 to-indigo-500"
        },
        {
            title: "Architecture & Tools",
            icon: <Cpu className="w-5 h-5" />,
            skills: ["Redux", "Zustand", "Webpack", "Vite", "Git"],
            color: "from-purple-500 to-pink-500"
        },
        {
            title: "Backend & API",
            icon: <Database className="w-5 h-5" />,
            skills: ["Node.js", "Express", "RESTful APIs", "GraphQL", "Firebase"],
            color: "from-emerald-500 to-teal-500"
        },
        {
            title: "Design & UX",
            icon: <Palette className="w-5 h-5" />,
            skills: ["Figma", "UI Design", "Responsive Layouts", "Accessibility", "A/B Testing"],
            color: "from-orange-500 to-rose-500"
        }
    ];

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 12
            }
        }
    };

    return (
        <section id="skills" className="py-24 relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary-500/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-[120px]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-50 mb-6 tracking-tight">Expertise</h2>
                    <p className="max-w-2xl mx-auto text-xl text-zinc-600 dark:text-zinc-400 font-light">
                        Combining creative design with technical excellence to build powerful digital products.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {skillCategories.map((category) => (
                        <motion.div
                            key={category.title}
                            variants={itemVariants}
                            className="group relative"
                        >
                            <div className="absolute inset-0 bg-white dark:bg-zinc-900 rounded-3xl -z-10 transition-all duration-300 group-hover:scale-[1.02] shadow-[0_4px_20px_rgb(0,0,0,0.03)] group-hover:shadow-2xl group-hover:shadow-primary-500/10 border border-zinc-200 dark:border-zinc-800" />

                            <div className="p-8 h-full flex flex-col">
                                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${category.color} p-0.5 mb-6`}>
                                    <div className="w-full h-full bg-white dark:bg-zinc-900 rounded-[14px] flex items-center justify-center text-zinc-900 dark:text-white">
                                        {category.icon}
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 mb-6">{category.title}</h3>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {category.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="px-3 py-1.5 text-xs font-medium rounded-xl bg-zinc-100/50 dark:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400 border border-zinc-200/50 dark:border-zinc-700/50 backdrop-blur-sm"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
