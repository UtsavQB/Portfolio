import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowRight, Star, GitFork } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

interface GithubRepo {
    id: number;
    name: string;
    description: string;
    html_url: string;
    stargazers_count: number;
    forks_count: number;
    language: string;
    homepage: string | null;
}

export function Projects() {
    const [githubProjects, setGithubProjects] = useState<GithubRepo[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchRepos = async () => {
            try {
                // Fetch top 6 recently updated repositories
                const response = await fetch("https://api.github.com/users/utsavQB/repos?sort=updated&per_page=6");
                if (!response.ok) throw new Error("Failed to fetch");
                const data = await response.json();
                setGithubProjects(data);
            } catch (error) {
                console.error("Error fetching GitHub projects:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchRepos();
    }, []);

    const projects = [
        {
            id: "salesbot-platform",
            title: "SalesBot",
            description: "Architected a scalable enterprise-grade monorepo using Turborepo and Bun. Engineered a high-performance frontend with React and Vite, featuring real-time chat and dynamic dashboards.",
            tech: ["Turborepo", "React", "TanStack Query", "MUI", "Bun"],
            github: "#",
            demo: "#"
        },
        {
            id: "aisante-crm-frontend",
            title: "AiSante CRM Frontend",
            description: "Developed a comprehensive healthcare CRM focusing on intuitive workflows. Designed interactive data visualizations and built a robust task management system with real-time collaboration.",
            tech: ["React", "Redux Toolkit", "Fluent UI", "Socket.io", "ECharts"],
            github: "#",
            demo: "#"
        },
        {
            id: "aisante-web-marketing",
            title: "AiSante Web (Marketing Platform)",
            description: "Built a cutting-edge landing page using Next.js 15 and React 19. Created immersive visual experiences with WebGL, GSAP, and physics-based animations.",
            tech: ["Next.js 15", "React 19", "Tailwind CSS 4", "GSAP", "WebGL"],
            github: "#",
            demo: "#"
        },
        {
            id: "qms-quality-system",
            title: "QMS (Quality Management System)",
            description: "Lead the development of an integrated QMS featuring HRMS and PMS suites. Designed a robust backend with Node.js and Prisma, featuring dynamic RBAC.",
            tech: ["Turborepo", "Node.js", "Prisma", "RBAC", "Docker"],
            github: "#",
            demo: "#"
        }
    ];

    return (
        <section id="projects" className="py-24 bg-white dark:bg-zinc-950 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Featured Projects */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">Featured Projects</h2>
                    <div className="w-20 h-1 bg-primary-500 mx-auto rounded-full mb-8" />
                    <p className="max-w-2xl mx-auto text-lg text-zinc-600 dark:text-zinc-400">
                        A selection of my recent work, showcasing my ability to build complex, scalable frontend applications.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group flex flex-col bg-white dark:bg-zinc-900/40 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 hover:border-primary-500/50 dark:hover:border-primary-500/50 transition-all hover:shadow-xl hover:shadow-primary-500/5 h-full relative"
                        >
                            <div className="p-6 flex-grow flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                        {project.title}
                                    </h3>
                                    <div className="flex gap-3 text-zinc-500 dark:text-zinc-400 relative z-10">
                                        <a href={project.github} className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors" aria-label="Github repository">
                                            <Github className="w-5 h-5" />
                                        </a>
                                        <a href={project.demo} className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors" aria-label="Live demo">
                                            <ExternalLink className="w-5 h-5" />
                                        </a>
                                    </div>
                                </div>

                                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6 flex-grow text-sm md:text-base">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-auto mb-6">
                                    {project.tech.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1 text-xs font-medium rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <Link
                                    to={`/projects/${project.id}`}
                                    className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors mt-auto group/link"
                                >
                                    View Case Study <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* GitHub Open Source Projects */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-4 flex items-center justify-center gap-3">
                        <Github className="w-8 h-8" /> Open Source Activity
                    </h2>
                    <p className="max-w-2xl mx-auto text-zinc-600 dark:text-zinc-400">
                        My recently updated repositories from GitHub.
                    </p>
                </motion.div>

                {isLoading ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="h-48 rounded-xl bg-zinc-100 dark:bg-zinc-900/50 animate-pulse border border-zinc-200 dark:border-zinc-800" />
                        ))}
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {githubProjects.map((repo, index) => (
                            <motion.a
                                href={repo.html_url}
                                target="_blank"
                                rel="noreferrer"
                                key={repo.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="group block p-6 bg-white dark:bg-zinc-900/40 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-primary-500/50 dark:hover:border-zinc-600 transition-all hover:shadow-lg shadow-sm"
                            >
                                <div className="flex justify-between items-start mb-3">
                                    <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-primary-500 transition-colors flex items-center gap-2">
                                        {repo.name}
                                    </h3>
                                    {repo.homepage && (
                                        <a href={repo.homepage} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-primary-500" onClick={(e) => e.stopPropagation()}>
                                            <ExternalLink className="w-4 h-4" />
                                        </a>
                                    )}
                                </div>
                                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6 line-clamp-2 min-h-[40px]">
                                    {repo.description || "No description provided."}
                                </p>
                                <div className="flex items-center gap-4 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                                    {repo.language && (
                                        <span className="flex items-center gap-1.5">
                                            <span className="w-2.5 h-2.5 rounded-full bg-primary-500" />
                                            {repo.language}
                                        </span>
                                    )}
                                    <span className="flex items-center gap-1">
                                        <Star className="w-3.5 h-3.5" />
                                        {repo.stargazers_count}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <GitFork className="w-3.5 h-3.5" />
                                        {repo.forks_count}
                                    </span>
                                </div>
                            </motion.a>
                        ))}
                    </div>
                )}

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 text-center"
                >
                    <a
                        href="https://github.com/utsavQB"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
                    >
                        <Github className="w-5 h-5" />
                        See all repositories
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
