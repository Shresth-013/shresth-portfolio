import { useLayoutEffect } from "react";

/**
 * Scroll-reveal: any element with the `reveal` class fades in (the existing `fade-in`
 * keyframe) the first time it scrolls into view.
 *
 * Progressive enhancement - an element is only hidden AFTER this hook has marked it
 * data-reveal="pending", so if JS never runs (or the browser lacks IntersectionObserver,
 * or the user prefers reduced motion) nothing is ever hidden.
 *
 * Only tag STATIC markup with `reveal`. Elements React adds later (e.g. a filtered list)
 * would never be observed and would stay hidden.
 */
export function useScrollReveal() {
    // Layout effect: runs before first paint, so there is no flash of unhidden content.
    useLayoutEffect(() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduceMotion || typeof IntersectionObserver === "undefined") return;

        const elements = [...document.querySelectorAll(".reveal")];
        if (elements.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.dataset.reveal = "visible";
                    observer.unobserve(entry.target);
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
        );

        elements.forEach((el) => {
            if (el.dataset.reveal !== "visible") el.dataset.reveal = "pending";
            observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);
}