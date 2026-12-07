import { ArrowUp, Github, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems } from "@/data/navigation";
import { profile } from "@/data/profile";
import { getConnectLinks } from "@/lib/links";

const socialIcons = { github: Github, linkedin: Linkedin };

const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export const Footer = () => {
  // Same fixed order as the hero (GitHub first); only links set in profile.js are shown
  const allLinks = getConnectLinks();
  const socials = ["github", "linkedin"]
    .map((key) => allLinks.find((link) => link.key === key))
    .filter(Boolean);

  return (
    <footer className="py-12 px-4 bg-card relative border-t border-border mt-12">
      <div className="container mx-auto flex flex-col items-center gap-6 md:flex-row md:justify-between">
        <p className="order-last text-sm text-muted-foreground md:order-none">
          &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-md px-2 text-sm text-muted-foreground",
                    "hover:text-primary transition-colors",
                    focusRing
                  )}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {socials.map(({ key, label, href }) => {
            const Icon = socialIcons[key];
            return (
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} (opens in a new tab)`}
                className={cn(
                  "inline-flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground",
                  "hover:text-primary hover:bg-primary/10 transition-colors",
                  focusRing
                )}
              >
                <Icon size={20} aria-hidden="true" />
              </a>
            );
          })}
          <a
            href="#hero"
            aria-label="Back to top"
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary",
              "hover:bg-primary/20 transition-colors",
              focusRing
            )}
          >
            <ArrowUp size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};