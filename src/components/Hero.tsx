import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
    return (
        <section id="hero" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
            {/* Background gradients */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 dark:bg-primary-500/10 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-lighten animate-blob" />
                <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500/20 dark:bg-blue-500/10 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-lighten animate-blob animation-delay-2000" />
                <div className="absolute -bottom-8 left-1/3 w-96 h-96 bg-purple-500/20 dark:bg-purple-500/10 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-lighten animate-blob animation-delay-4000" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: {
                                staggerChildren: 0.2
                            }
                        }
                    }}
                    className="text-center max-w-3xl mx-auto"
                >
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 text-xs sm:text-sm font-bold mb-8 border border-primary-200 dark:border-primary-500/20 shadow-sm uppercase tracking-wider"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
                        </span>
                        Available for new opportunities
                    </motion.div>

                    <motion.h1
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-zinc-900 dark:text-white leading-[1.1]"
                    >
                        Building the future with <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-indigo-600 dark:from-primary-400 dark:to-indigo-400">
                            Intelligent Code.
                        </span>
                    </motion.h1>

                    <motion.p
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        className="text-lg text-zinc-600 dark:text-zinc-400 mb-10 leading-relaxed font-medium"
                    >
                        Hi, I'm Utsav. A Full-Stack Engineer passionate about creating
                        premium digital experiences and AI-powered solutions.
                    </motion.p>
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        className="flex flex-wrap items-center justify-center gap-4"
                    >
                        <a
                            href="#projects"
                            className="px-8 py-3.5 rounded-full bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 shadow-lg shadow-zinc-900/20 dark:shadow-zinc-50/10 group"
                        >
                            View My Work
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                            href="#contact"
                            className="px-8 py-3.5 rounded-full bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50 font-medium border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 shadow-sm"
                        >
                            Contact Me
                        </a>
                        <button
                            onClick={() => window.dispatchEvent(new CustomEvent('open-chatbot'))}
                            className="px-8 py-3.5 rounded-full bg-primary-500/10 text-primary-600 dark:text-primary-400 font-medium border border-primary-500/20 hover:bg-primary-500/20 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 shadow-sm"
                        >
                            <Sparkles className="w-4 h-4" />
                            Try AI Assistant
                        </button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
