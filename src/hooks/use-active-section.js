import { useEffect, useState } from "react";

/**
 * Scroll-spy: returns the id of the section currently under a thin band near the
 * upper-middle of the viewport. Uses IntersectionObserver (no scroll listeners).
 *
 * - `ids` must be a STABLE array (module constant) listed in on-page order.
 * - The last section is often too short to reach the band, so when the <footer>
 *   scrolls into view the last id is forced active.
 */
export function useActiveSection(ids) {
    const [activeId, setActiveId] = useState(ids[0] ?? null);

    useEffect(() => {
        if (typeof IntersectionObserver === "undefined") return;

        const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
        if (sections.length === 0) return;

        const inBand = new Set();
        let atEnd = false;

        const update = () => {
            if (atEnd) {
                setActiveId(ids[ids.length - 1]);
                return;
            }
            // Sections are contiguous, so normally exactly one is in the band; at a seam take the later one.
            const current = ids.filter((id) => inBand.has(id));
            if (current.length > 0) setActiveId(current[current.length - 1]);
        };

        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) inBand.add(entry.target.id);
                    else inBand.delete(entry.target.id);
                });
                update();
            },
            { rootMargin: "-40% 0px -55% 0px" }
        );
        sections.forEach((section) => sectionObserver.observe(section));

        const footer = document.querySelector("footer");
        let endObserver;
        if (footer) {
            endObserver = new IntersectionObserver(([entry]) => {
                atEnd = entry.isIntersecting;
                update();
            });
            endObserver.observe(footer);
        }

        return () => {
            sectionObserver.disconnect();
            endObserver?.disconnect();
        };
    }, [ids]);

    return activeId;
}