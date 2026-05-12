import { motion } from "framer-motion";

export function BackgroundPattern() {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
            {/* Liquid Topographic Waves */}
            <svg 
                className="absolute top-0 left-0 w-full h-full opacity-20 dark:opacity-30" 
                viewBox="0 0 1000 1000" 
                preserveAspectRatio="none"
            >
                <motion.path
                    animate={{
                        d: [
                            "M0,1000 L0,200 C300,100 700,300 1000,200 L1000,1000 Z",
                            "M0,1000 L0,300 C400,200 600,100 1000,300 L1000,1000 Z",
                            "M0,1000 L0,200 C300,100 700,300 1000,200 L1000,1000 Z"
                        ]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    fill="url(#grad1)"
                />
                <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
                    </linearGradient>
                </defs>
            </svg>

            {/* Floating Geometric Orbs */}
            {[...Array(5)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full blur-[100px]"
                    style={{
                        width: Math.random() * 400 + 200,
                        height: Math.random() * 400 + 200,
                        background: i % 2 === 0 ? "rgba(139, 92, 246, 0.1)" : "rgba(99, 102, 241, 0.1)",
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        x: [0, Math.random() * 100 - 50, 0],
                        y: [0, Math.random() * 100 - 50, 0],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: Math.random() * 10 + 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            ))}

            {/* Digital Grid Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
        </div>
    );
}
