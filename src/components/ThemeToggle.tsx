import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "../lib/utils";

interface ThemeToggleProps {
    className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        // Check initial preference from localStorage or system
        const savedTheme = localStorage.getItem("theme");
        const isDarkMode = savedTheme === "dark" || 
            (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches);

        setIsDark(isDarkMode);
        if (isDarkMode) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, []);

    const toggleTheme = () => {
        const newTheme = !isDark;
        setIsDark(newTheme);
        if (newTheme) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    };

    return (
        <button
            onClick={toggleTheme}
            className={cn(
                "p-2 rounded-full transition-colors duration-200",
                "hover:bg-zinc-100 dark:hover:bg-zinc-800",
                "text-zinc-700 dark:text-zinc-300",
                className
            )}
            aria-label="Toggle theme"
        >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
    );
}
