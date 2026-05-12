import { Github, Twitter, Linkedin, Mail, Heart } from "lucide-react";

export function Footer() {
    return (
        <footer className="py-12 bg-white dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col items-center md:items-start">
                        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-indigo-600 dark:from-primary-500 dark:to-indigo-400 mb-2">
                            Utsav.
                        </span>
                        <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-xs text-center md:text-left">
                            Building premium digital experiences with a focus on design and performance.
                        </p>
                    </div>

                    <div className="flex items-center gap-6">
                        <a href="https://github.com/utsavQB" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
                            <Github className="w-5 h-5" />
                        </a>
                        <a href="#" className="text-zinc-400 hover:text-blue-400 transition-colors">
                            <Twitter className="w-5 h-5" />
                        </a>
                        <a href="#" className="text-zinc-400 hover:text-blue-600 transition-colors">
                            <Linkedin className="w-5 h-5" />
                        </a>
                        <a href="mailto:hello@utsav.me" className="text-zinc-400 hover:text-primary-500 transition-colors">
                            <Mail className="w-5 h-5" />
                        </a>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-zinc-100 dark:border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
                    <p>&copy; {new Date().getFullYear()} Utsav Patel. All rights reserved.</p>
                    <p className="flex items-center gap-1.5">
                        Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> in India
                    </p>
                </div>
            </div>
        </footer>
    );
}
