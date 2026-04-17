"use client";

import { useEffect, useState } from "react";

interface ReadingProgressProps {
    targetSelector?: string;
}

/**
 * Fixed progress bar that tracks scroll through a target element (typically the article body).
 * Falls back to full-document scroll when no target found.
 */
export function ReadingProgress({ targetSelector = "[data-article-body]" }: ReadingProgressProps) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const compute = () => {
            const target = document.querySelector<HTMLElement>(targetSelector);
            if (target) {
                const rect = target.getBoundingClientRect();
                const total = target.offsetHeight - window.innerHeight;
                const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
                setProgress(total > 0 ? (scrolled / total) * 100 : 0);
            } else {
                const total = document.documentElement.scrollHeight - window.innerHeight;
                setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
            }
        };
        compute();
        window.addEventListener("scroll", compute, { passive: true });
        window.addEventListener("resize", compute);
        return () => {
            window.removeEventListener("scroll", compute);
            window.removeEventListener("resize", compute);
        };
    }, [targetSelector]);

    return (
        <div
            className="reading-progress"
            role="progressbar"
            aria-label="Lesefortschritt"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            style={{ width: `${progress}%` }}
        />
    );
}
