import { useState } from "react";

const MAX_STARS = 150;
const METEOR_COUNT = 4;

// Generated ONCE per page load. Positions are percentages, so the sky simply scales on resize
// instead of re-randomising. Sized from the largest screen dimension to avoid sparse skies
// when the window is later enlarged.
const generateStars = () => {
    const width = Math.max(window.innerWidth, window.screen?.width ?? 0);
    const height = Math.max(window.innerHeight, window.screen?.height ?? 0);
    const count = Math.min(MAX_STARS, Math.floor((width * height) / 10000));

    return Array.from({ length: count }, (_, i) => ({
        id: i,
        size: Math.random() * 3 + 1,
        x: Math.random() * 100,
        y: Math.random() * 100,
        opacity: Math.random() * 0.5 + 0.5,
        animationDuration: Math.random() * 4 + 2,
    }));
};

const generateMeteors = () =>
    Array.from({ length: METEOR_COUNT }, (_, i) => ({
        id: i,
        size: Math.random() * 2 + 1,
        x: Math.random() * 100,
        y: Math.random() * 20,
        delay: Math.random() * 15,
        animationDuration: Math.random() * 3 + 3,
    }));

export const NovaBackground = () => {
    const [stars] = useState(generateStars);
    const [meteors] = useState(generateMeteors);

    // Colours come from the --star CSS variable (white in dark mode, primary-tinted in light mode).
    // prefers-reduced-motion is handled in index.css (meteors hidden, pulse stopped).
    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
            {stars.map((star) => (
                <div
                    key={star.id}
                    className="star animate-pulse-subtle"
                    style={{
                        width: star.size + "px",
                        height: star.size + "px",
                        left: star.x + "%",
                        top: star.y + "%",
                        opacity: star.opacity,
                        animationDuration: star.animationDuration + "s",
                    }}
                />
            ))}

            {meteors.map((meteor) => (
                <div
                    key={meteor.id}
                    className="meteor animate-meteor"
                    style={{
                        width: meteor.size * 35 + "px",
                        height: meteor.size * 2 + "px",
                        left: meteor.x + "%",
                        top: meteor.y + "%",
                        animationDelay: meteor.delay + "s",
                        animationDuration: meteor.animationDuration + "s",
                    }}
                />
            ))}
        </div>
    );
};