"use client";

import React, { useEffect, useRef, useState } from "react";
import { IconMoon, IconSun } from "@tabler/icons-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useTheme } from "next-themes";
import { revealTheme } from "@/lib/theme-transition";
import { useDarkClass } from "@/lib/use-dark-class";

const navItems = [
    { title: "About", href: "#about" },
    { title: "Open Source", href: "#open-source" },
    { title: "Tech Stack", href: "#skills" },
    { title: "Products", href: "#products" },
    { title: "Projects", href: "#projects" },
    { title: "Research", href: "#research" },
    { title: "Blog", href: "#blogs" },
    { title: "Contact", href: "#contact" },
];

// A soft, nearly critically damped spring: the highlight glides to the next link without bouncing past it.
const PILL_SPRING = { stiffness: 300, damping: 32, mass: 0.8 };
const PILL_INSET = 4;

// Render the persistent section navigation and the existing theme control.
export const Navbar = () => {
    const { setTheme } = useTheme();
    // The page's class changes as the reveal starts, so the icon and the next press always match what is on screen.
    const isDark = useDarkClass() === true;
    const [hovered, setHovered] = useState<string | null>(null);
    const [active, setActive] = useState<string | null>(null);
    const [tone, setTone] = useState<"sky" | "night" | undefined>("sky");
    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 32, mass: 0.3 });
    const highlighted = hovered ?? active;
    const stillMotion = useReducedMotion();
    const cells = useRef(new Map<string, HTMLAnchorElement>());
    const pillX = useSpring(0, PILL_SPRING);
    const pillWidth = useSpring(0, PILL_SPRING);
    const pillOpacity = useSpring(0, { stiffness: 260, damping: 30 });

    // One glass highlight stays mounted and slides between links. It fades in where it first appears,
    // and fades out over the hero and footer, instead of being torn down and rebuilt on every change.
    useEffect(() => {
        const place = () => {
            const cell = highlighted ? cells.current.get(highlighted) : undefined;
            if (!cell) {
                pillOpacity.set(0);
                return;
            }
            const x = cell.offsetLeft + PILL_INSET;
            const width = cell.offsetWidth - PILL_INSET * 2;
            if (stillMotion || pillOpacity.get() < 0.05) {
                pillX.jump(x);
                pillWidth.jump(width);
            } else {
                pillX.set(x);
                pillWidth.set(width);
            }
            if (stillMotion) pillOpacity.jump(1);
            else pillOpacity.set(1);
        };
        place();
        const resize = new ResizeObserver(place);
        cells.current.forEach((cell) => resize.observe(cell));
        return () => resize.disconnect();
    }, [highlighted, stillMotion, pillX, pillWidth, pillOpacity]);

    // Mark the section crossing the middle of the screen, at most once per frame.
    // Positions are read in page coordinates only when the layout changes, so a scroll frame does arithmetic and never
    // asks the browser to measure the page, which would force it to finish any pending style work first.
    useEffect(() => {
        let frame = 0;
        let sections: { href: string; top: number; bottom: number }[] = [];
        let heroBottom = 0;
        let footerTop = Infinity;
        const measure = () => {
            const y = window.scrollY;
            sections = navItems.flatMap((item) => {
                const bounds = document.querySelector(item.href)?.getBoundingClientRect();
                return bounds ? [{ href: item.href, top: bounds.top + y, bottom: bounds.bottom + y }] : [];
            });
            heroBottom = (document.querySelector(".hero-linework")?.getBoundingClientRect().bottom ?? 0) + y;
            const footer = document.getElementById("site-footer")?.getBoundingClientRect().top;
            footerTop = footer === undefined ? Infinity : footer + y;
        };
        const update = () => {
            frame = 0;
            const y = window.scrollY;
            const line = y + window.innerHeight * 0.45;
            setActive(sections.find((section) => section.top <= line && section.bottom > line)?.href ?? null);
            const overFooter = footerTop - y < 28;
            setTone(heroBottom - y > 28 || (overFooter && !isDark) ? "sky" : overFooter ? "night" : undefined);
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        const onLayout = () => {
            measure();
            onScroll();
        };
        onLayout();
        const resize = new ResizeObserver(onLayout);
        resize.observe(document.body);
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onLayout);
        return () => {
            cancelAnimationFrame(frame);
            resize.disconnect();
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onLayout);
        };
    }, [isDark]);

    return (
        <header className="glass-header fixed inset-x-0 top-0 z-[5000]" data-tone={tone}>
            <nav className="site-nav mx-auto h-14 w-full max-w-[64rem] border-x border-[var(--line-soft)]">
                <a
                    href="#"
                    className="pixel-brand flex h-full w-full items-center justify-center border-r border-[var(--line-soft)] text-sm font-semibold tracking-tight"
                    aria-label="Aafi Malek home"
                >
                    AM
                </a>
                <div className="nav-main relative flex min-w-0 items-center overflow-x-auto" onMouseLeave={() => setHovered(null)}>
                    <motion.span className="nav-glass" aria-hidden="true" style={{ x: pillX, width: pillWidth, opacity: pillOpacity }} />
                    {navItems.map((item) => (
                        <a
                            key={item.href}
                            ref={(cell) => {
                                if (cell) cells.current.set(item.href, cell);
                                else cells.current.delete(item.href);
                            }}
                            href={item.href}
                            aria-current={active === item.href ? "location" : undefined}
                            onMouseEnter={() => setHovered(item.href)}
                            className="nav-cell relative whitespace-nowrap border-r border-[var(--line-soft)] px-3 py-5 text-xs font-medium text-neutral-600 transition-colors hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white sm:px-4"
                        >
                            <span className="relative">{item.title}</span>
                        </a>
                    ))}
                </div>
                <button
                    type="button"
                    aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                    onClick={(event) => {
                        const bounds = event.currentTarget.getBoundingClientRect();
                        revealTheme(isDark ? "light" : "dark", { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 }, setTheme);
                    }}
                    className="flex h-full w-full items-center justify-center border-l border-[var(--line-soft)] text-neutral-700 transition-colors hover:bg-[var(--module-hover)] dark:text-neutral-200"
                >
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                            key={isDark ? "sun" : "moon"}
                            initial={{ rotate: -60, scale: 0.6, opacity: 0 }}
                            animate={{ rotate: 0, scale: 1, opacity: 1 }}
                            exit={{ rotate: 60, scale: 0.6, opacity: 0 }}
                            transition={{ duration: 0.16 }}
                        >
                            {isDark ? <IconSun className="h-4 w-4" /> : <IconMoon className="h-4 w-4" />}
                        </motion.span>
                    </AnimatePresence>
                </button>
            </nav>
            <motion.div className="nav-progress" style={{ scaleX: progress }} aria-hidden="true" />
        </header>
    );
};
