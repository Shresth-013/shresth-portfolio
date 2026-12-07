import { Moon, Sun } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const ThemeToggle = () => {
    // The inline script in index.html has already set the `dark` class before React mounts,
    // so read the real state from the DOM instead of guessing in an effect (no flash).
    const [isDarkMode, setIsDarkMode] = useState(() =>
        document.documentElement.classList.contains("dark")
    );

    const toggleTheme = () => {
        const next = !isDarkMode;
        document.documentElement.classList.toggle("dark", next);
        try {
            localStorage.setItem("theme", next ? "dark" : "light");
        } catch {
            // Storage unavailable (private mode etc.) - the toggle still works for this session.
        }
        setIsDarkMode(next);
    };

    return (
        <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            aria-pressed={isDarkMode}
            className={cn(
                "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
                "hover:bg-primary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            )}
        >
            {isDarkMode ? (
                <Sun className="h-6 w-6 text-yellow-300" aria-hidden="true" />
            ) : (
                <Moon className="h-6 w-6 text-blue-900" aria-hidden="true" />
            )}
        </button>
    );
};