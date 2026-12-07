import { ArrowDown, ArrowRight, Github, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { getConnectLinks } from "@/lib/links";

const socialIcons = { github: Github, linkedin: Linkedin };

// Shared keyboard-focus ring for every interactive element in the hero
const focusRing =
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const plural = (n, one, many) => (n === 1 ? one : many);

export const PrimeDisplay = () => {
    // Proof strip: derived from the data files so it can never drift from reality.
    const liveCount = projects.filter((p) => p.status === "live").length;
    const proof = [
        liveCount > 0 && { value: liveCount, label: plural(liveCount, "live deployment", "live deployments") },
        projects.length > 0 && { value: projects.length, label: plural(projects.length, "featured project", "featured projects") },
        profile.focus.length > 0 && { label: profile.focus.join(" · ") },
    ].filter(Boolean);

    const resumeIsHosted = profile.resumeUrl?.startsWith("/");

    // Fixed order (GitHub first), independent of the order links.js returns them in
    const allLinks = getConnectLinks();
    const socials = ["github", "linkedin"]
        .map((key) => allLinks.find((link) => link.key === key))
        .filter(Boolean);

    return (
        <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-24 sm:pt-28 sm:pb-28">
            <div className="container max-w-4xl mx-auto text-center z-10">
                <div className="space-y-5 sm:space-y-6">
                    {/* Availability - hidden entirely when not set in profile.js */}
                    {profile.availabilityShort && (
                        <p className="inline-flex items-center gap-2 rounded-2xl sm:rounded-full border border-border bg-card/60 backdrop-blur-sm px-4 py-1.5 text-xs sm:text-sm text-muted-foreground opacity-0 animate-fade-in">
                            <span className="h-2 w-2 shrink-0 rounded-full bg-primary animate-pulse-subtle" aria-hidden="true" />
                            {profile.availabilityShort}
                        </p>
                    )}

                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
                        <span className="opacity-0 animate-fade-in">Hi, I'm</span>
                        <span className="text-primary opacity-0 animate-fade-in-delay-1">{" "}
                            Shresth</span>
                        <span className="text-gradient ml-2 opacity-0 animate-fade-in-delay-2" >{" "}
                            Raj</span>
                    </h1>

                    <div className="space-y-1 opacity-0 animate-fade-in-delay-2">
                        <p className="font-heading text-xl md:text-2xl font-semibold text-foreground">{profile.role}</p>
                        <p className="text-sm md:text-base text-muted-foreground">{profile.tagline}</p>
                    </div>

                    <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in-delay-3">
                        {profile.valueStatement}
                    </p>

                    <div className="space-y-5 sm:space-y-6 pt-1 sm:pt-2 opacity-0 animate-fade-in-delay-4">
                        {/* CTAs: stacked full-width on phones, inline from sm */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
                            <a
                                href="#projects"
                                className={cn("stellar-button min-h-11 inline-flex items-center justify-center", focusRing)}
                            >
                                View Projects
                            </a>

                            {profile.resumeUrl && (
                                <a
                                    href={profile.resumeUrl}
                                    {...(resumeIsHosted
                                        ? { download: true }
                                        : { target: "_blank", rel: "noopener noreferrer" })}
                                    className={cn(
                                        "min-h-11 inline-flex items-center justify-center px-6 py-2 rounded-full border border-primary text-primary font-medium",
                                        "hover:bg-primary/10 transition-colors duration-300",
                                        focusRing
                                    )}
                                >
                                    {resumeIsHosted ? "Download Resume" : "View Resume"}
                                </a>
                            )}

                            <a
                                href="#contact"
                                className={cn(
                                    "min-h-11 inline-flex items-center justify-center gap-1.5 px-3 rounded-full text-foreground/80",
                                    "hover:text-primary transition-colors duration-300 group",
                                    focusRing
                                )}
                            >
                                Hire me for a project
                                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                            </a>
                        </div>

                        {/* Social row */}
                        {socials.length > 0 && (
                            <ul className="flex items-center justify-center gap-2" aria-label="Social profiles">
                                {socials.map(({ key, label, href }) => {
                                    const Icon = socialIcons[key];
                                    return (
                                        <li key={key}>
                                            <a
                                                href={href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`${label} (opens in a new tab)`}
                                                className={cn(
                                                    "h-11 w-11 inline-flex items-center justify-center rounded-full text-foreground/80",
                                                    "hover:text-primary hover:bg-primary/10 transition-colors duration-300",
                                                    focusRing
                                                )}
                                            >
                                                <Icon size={20} aria-hidden="true" />
                                            </a>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}

                        {/* Proof strip: verifiable facts only */}
                        {proof.length > 0 && (
                            <ul className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-muted-foreground">
                                {proof.map((item) => (
                                    <li
                                        key={item.label}
                                        className="rounded-full border border-border bg-secondary/50 px-3 py-1"
                                    >
                                        {item.value !== undefined && (
                                            <span className="font-semibold text-foreground">{item.value} </span>
                                        )}
                                        {item.label}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>

            {/* Scroll cue: now a real link, hidden for reduced-motion users */}
            <a
                href="#about"
                aria-label="Scroll to the About section"
                className={cn(
                    "absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center rounded-md px-2",
                    "text-muted-foreground hover:text-primary transition-colors animate-bounce motion-reduce:hidden",
                    focusRing
                )}
            >
                <span className="text-sm mb-2">Scroll</span>
                <ArrowDown className="h-5 w-5 text-primary" aria-hidden="true" />
            </a>
        </section>
    );
};