import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navItems } from "@/data/navigation";
import { profile } from "@/data/profile";
import { getResumeLink } from "@/lib/links";
import { useActiveSection } from "@/hooks/use-active-section";
import { ThemeToggle } from "@/components/ThemeToggle";

const [firstName, ...restName] = profile.name.split(" ");
const lastName = restName.join(" ");

// Stable reference: the scroll-spy hook re-subscribes whenever this array changes.
const sectionIds = navItems.map((item) => item.id);

const FOCUSABLE = "a[href], button:not([disabled])";
const focusRing =
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const activeId = useActiveSection(sectionIds);
    const resume = getResumeLink();

    const headerRef = useRef(null);
    const overlayRef = useRef(null);
    const menuButtonRef = useRef(null);
    const wasMenuOpen = useRef(false);

    // Blur/shadow once the page has scrolled a little.
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10);

        handleScroll(); // correct state on mount (e.g. reload mid-page)
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // While the mobile menu is open: lock page scroll, hide the rest of the page from
    // keyboard + assistive tech, close on Escape and keep Tab focus inside the header.
    useEffect(() => {
        if (!isMenuOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const outside = [document.getElementById("main"), document.querySelector("footer")].filter(Boolean);
        outside.forEach((el) => el.setAttribute("inert", ""));

        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setIsMenuOpen(false);
                return;
            }
            if (e.key !== "Tab" || !headerRef.current) return;

            const items = [...headerRef.current.querySelectorAll(FOCUSABLE)].filter(
                (el) => el.getClientRects().length > 0
            );
            if (items.length === 0) return;

            const first = items[0];
            const last = items[items.length - 1];
            const active = document.activeElement;

            if (!headerRef.current.contains(active)) {
                e.preventDefault();
                first.focus();
            } else if (e.shiftKey && active === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && active === last) {
                e.preventDefault();
                first.focus();
            }
        };
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            outside.forEach((el) => el.removeAttribute("inert"));
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isMenuOpen]);

    // Focus management: into the menu on open, back to the hamburger on close.
    useEffect(() => {
        if (isMenuOpen) {
            overlayRef.current?.querySelector("a")?.focus({ preventScroll: true });
        } else if (wasMenuOpen.current) {
            menuButtonRef.current?.focus({ preventScroll: true });
        }
        wasMenuOpen.current = isMenuOpen;
    }, [isMenuOpen]);

    // If the window grows to desktop width with the menu open, close it (and release the scroll lock).
    useEffect(() => {
        const mq = window.matchMedia("(min-width: 1024px)");
        const handleChange = (e) => {
            if (e.matches) setIsMenuOpen(false);
        };
        mq.addEventListener("change", handleChange);
        return () => mq.removeEventListener("change", handleChange);
    }, []);

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header ref={headerRef}>
            <nav
                aria-label="Primary"
                className={cn(
                    "fixed w-full z-40 transition-all duration-300",
                    isScrolled ? "py-2 bg-background/80 backdrop-blur-md shadow-xs" : "py-4"
                )}
            >
                <div className="container flex items-center justify-between gap-4">
                    <a
                        className={cn("text-xl font-bold text-primary flex items-center shrink-0 min-h-11 rounded-md", focusRing)}
                        href="#hero"
                    >
                        <span className="relative z-10">
                            <span className="text-glow text-foreground">{firstName}</span>{" "}
                            {lastName}
                        </span>
                    </a>

                    {/* Desktop links */}
                    <div className="hidden lg:flex flex-1 items-center justify-center gap-6">
                        {navItems.map((item) => {
                            const isActive = activeId === item.id;
                            return (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    aria-current={isActive ? "true" : undefined}
                                    className={cn(
                                        "relative inline-flex min-h-11 items-center rounded-sm px-1 transition-colors duration-300",
                                        isActive
                                            ? "text-primary after:absolute after:inset-x-1 after:bottom-2 after:h-0.5 after:rounded-full after:bg-primary"
                                            : "text-foreground/80 hover:text-primary",
                                        focusRing
                                    )}
                                >
                                    {item.name}
                                </a>
                            );
                        })}
                    </div>

                    {/* Actions: ONE theme toggle lives here at every width */}
                    <div className="flex items-center gap-2">
                        {resume && (
                            <a
                                href={resume.href}
                                {...resume.props}
                                className={cn(
                                    "hidden lg:inline-flex min-h-10 items-center rounded-full px-4 text-foreground/80",
                                    "hover:text-primary hover:bg-primary/10 transition-colors duration-300",
                                    focusRing
                                )}
                            >
                                Resume
                            </a>
                        )}
                        <a
                            href="#contact"
                            className={cn("hidden lg:inline-flex stellar-button min-h-10 items-center", focusRing)}
                        >
                            Hire Me
                        </a>

                        <ThemeToggle />

                        <button
                            ref={menuButtonRef}
                            onClick={() => setIsMenuOpen((prev) => !prev)}
                            className={cn(
                                "lg:hidden h-11 w-11 inline-flex items-center justify-center rounded-full text-foreground",
                                focusRing
                            )}
                            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={isMenuOpen}
                            aria-controls="mobile-menu"
                        >
                            {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile overlay lives OUTSIDE <nav>: the nav gets backdrop-filter when scrolled,
                and a filtered ancestor would shrink this fixed overlay to the navbar's size. */}
            <div
                id="mobile-menu"
                ref={overlayRef}
                inert={!isMenuOpen}
                className={cn(
                    "fixed inset-0 bg-background/95 backdrop-blur-md z-30 flex flex-col overflow-y-auto px-6 pt-20 pb-8",
                    "transition-all duration-300 lg:hidden",
                    isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                )}
            >
                <div className="m-auto flex w-full max-w-xs flex-col items-center">
                    <div className="flex flex-col items-center space-y-2 text-xl">
                        {navItems.map((item) => {
                            const isActive = activeId === item.id;
                            return (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    aria-current={isActive ? "true" : undefined}
                                    onClick={closeMenu}
                                    className={cn(
                                        "min-h-11 inline-flex items-center rounded-md px-4 transition-colors duration-300",
                                        isActive ? "text-primary font-semibold" : "text-foreground/80 hover:text-primary",
                                        focusRing
                                    )}
                                >
                                    {item.name}
                                </a>
                            );
                        })}
                    </div>

                    <div className="mt-8 flex w-full flex-col gap-3">
                        {resume && (
                            <a
                                href={resume.href}
                                {...resume.props}
                                onClick={closeMenu}
                                className={cn(
                                    "min-h-11 inline-flex items-center justify-center rounded-full border border-primary px-6 py-2 font-medium text-primary",
                                    "hover:bg-primary/10 transition-colors duration-300",
                                    focusRing
                                )}
                            >
                                Resume
                            </a>
                        )}
                        <a
                            href="#contact"
                            onClick={closeMenu}
                            className={cn("stellar-button min-h-11 inline-flex items-center justify-center", focusRing)}
                        >
                            Hire Me
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
};