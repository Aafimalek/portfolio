"use client";

import { useEffect } from "react";

const SETTLE_MS = 150;

/**
 * Mark the page while it scrolls, so hover effects pause until it settles.
 * Cards sliding under a resting cursor would otherwise lift, animate their large shadows and drop again,
 * repainting each card on every frame of the scroll. Hover comes back for whatever is under the cursor once scrolling stops.
 */
export function ScrollState() {
    useEffect(() => {
        const root = document.documentElement;
        let timer = 0;
        const settle = () => {
            timer = 0;
            root.classList.remove("is-scrolling");
        };
        const onScroll = () => {
            if (timer) window.clearTimeout(timer);
            else root.classList.add("is-scrolling");
            timer = window.setTimeout(settle, SETTLE_MS);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.clearTimeout(timer);
            root.classList.remove("is-scrolling");
        };
    }, []);
    return null;
}
