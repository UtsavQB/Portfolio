import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import { Helmet } from "react-helmet-async";

export function ProjectDetails() {

  // Mock data for case study, in a real app this would be fetched from an API or data file based on the ID.
  const project = {
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce platform built with modern web technologies.",
    problem: "The client needed a highly scalable, real-time inventory management system that could handle thousands of concurrent users during flash sales.",
    approach: "We implemented Next.js for SSR to ensure fast load times and SEO. Redux was used for complex state management, while a custom Node.js microservice architecture handled the high-throughput inventory checks.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Redux", "Stripe", "Node.js"],
    outcome: "The platform successfully handled a 300% increase in traffic during the holiday season without any downtime, resulting in a 45% increase in total revenue.",
    github: "#",
    demo: "#"
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
    >
      <Helmet>
        <title>{project.title} | Case Study</title>
      </Helmet>

      <Link to="/" className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" />
        Back to Portfolio
      </Link>

      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-4xl md:text-6xl font-bold text-zinc-900 dark:text-zinc-50 mb-6 tracking-tight"
      >
        {project.title}
      </motion.h1>

      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="relative aspect-video rounded-3xl overflow-hidden mb-12 shadow-2xl border border-zinc-200 dark:border-zinc-800"
      >
        <img 
            src="/ecommerce_mockup_1777622856789.png" 
            alt={project.title} 
            className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/50 to-transparent" />
      </motion.div>

      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-12">
          <section>
            <h2 className="text-xl font-semibold text-primary-600 dark:text-primary-400 mb-4 uppercase tracking-widest text-sm">The Problem</h2>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-xl font-light">{project.problem}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary-600 dark:text-primary-400 mb-4 uppercase tracking-widest text-sm">Our Approach</h2>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-xl font-light">{project.approach}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary-600 dark:text-primary-400 mb-4 uppercase tracking-widest text-sm">The Outcome</h2>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-xl font-light">{project.outcome}</p>
          </section>
        </div>

        <div className="space-y-8">
            <div className="glass p-6 rounded-2xl">
                <h3 className="font-bold text-zinc-900 dark:text-zinc-50 mb-4">Technologies</h3>
                <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                    <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                    >
                        {tech}
                    </span>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-3">
                <a href={project.demo} className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary-600 text-white hover:bg-primary-700 transition-all hover:scale-[1.02] active:scale-[0.98] font-medium shadow-lg shadow-primary-600/20">
                    <ExternalLink className="w-5 h-5" />
                    Launch Live Demo
                </a>
                <a href={project.github} className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all hover:scale-[1.02] active:scale-[0.98] font-medium">
                    <Github className="w-5 h-5" />
                    View Repository
                </a>
            </div>
        </div>
      </div>

    </motion.div>
  );
}
