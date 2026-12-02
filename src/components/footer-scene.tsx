"use client";

import { useEffect, useRef } from "react";
import { useDarkClass } from "@/lib/use-dark-class";
import { createBurns, flameActive, inFlame } from "@/lib/dragon-flame";

const IMAGE_WIDTH = 2172;
const IMAGE_HEIGHT = 724;
const WATERLINE = 0.8;
const MOON_X = 0.42;
const MOON_DARK = [52, 80, 116];
const MOON_LIGHT = [190, 220, 250];
const MOON_PEAK = "#abcef4";
const SUN_DARK = [255, 206, 104];
const SUN_LIGHT = [255, 238, 176];
const SUN_GLINT = "#fff3c4";
const MOON_CRATERS = [[-0.36, -0.42, 0.13], [0.32, -0.22, 0.09], [0.1, 0.46, 0.16], [-0.54, 0.2, 0.07], [0.56, 0.3, 0.06], [-0.1, 0.04, 0.05]];
const STRIP = 2;
const FRAME_MS = 1000 / 30;

// Windows and lanterns in the painting, as fractions of the image.
const LIGHTS = [
    { x: 0.0565, y: 0.715, size: 34 },
    { x: 0.5655, y: 0.553, size: 24 },
    { x: 0.6425, y: 0.645, size: 30 },
    { x: 0.73, y: 0.447, size: 34 },
    { x: 0.845, y: 0.725, size: 26 },
];

type Ring = { x: number; y: number; age: number; size: number };
type Star = { x: number; y: number; size: number; phase: number; speed: number };
type Firefly = { x: number; y: number; phase: number; drift: number };
type Petal = { x: number; y: number; speed: number; sway: number; spin: number; phase: number; size: number };
type Bird = { offset: number; lag: number };
type Cloud = { x: number; y: number; speed: number; image: HTMLCanvasElement };
type Meteor = { x: number; y: number; age: number };

// Run a loop only while its element is on screen.
function whileVisible(element: Element, onFrame: (seconds: number) => void) {
    let frame = 0;
    let lastDraw = 0;
    const tick = (time: number) => {
        frame = requestAnimationFrame(tick);
        if (time - lastDraw < FRAME_MS) return;
        lastDraw = time;
        onFrame(time / 1000);
    };
    const observer = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        frame = entry.isIntersecting ? requestAnimationFrame(tick) : 0;
    });
    observer.observe(element);
    return () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
    };
}

const prefersStillness = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The scene follows the site theme, so light mode is a sunny day and dark mode is the night.
// It reads the page's class, which the theme toggle flips at the start of its reveal, so the scene changes with the CSS.
// Undefined until the browser knows the theme, so nothing is drawn for the wrong one on load.
function useIsDay() {
    const isDark = useDarkClass();
    return isDark === undefined ? undefined : !isDark;
}

const discSize = (width: number) => Math.round(Math.max(64, Math.min(124, width * 0.066)));

// Work out where a point of the painting lands, since it is cropped to cover its frame from the bottom.
function coverMap(width: number, height: number) {
    const scale = Math.max(width / IMAGE_WIDTH, height / IMAGE_HEIGHT);
    return { scale, left: (width - IMAGE_WIDTH * scale) / 2, top: height - IMAGE_HEIGHT * scale };
}

const hash = (x: number, y: number) => {
    const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return value - Math.floor(value);
};

const smoothstep = (from: number, to: number, value: number) => {
    const amount = Math.min(1, Math.max(0, (value - from) / (to - from)));
    return amount * amount * (3 - 2 * amount);
};

function noise(x: number, y: number) {
    const cellX = Math.floor(x);
    const cellY = Math.floor(y);
    const blendX = smoothstep(0, 1, x - cellX);
    const blendY = smoothstep(0, 1, y - cellY);
    const top = hash(cellX, cellY) * (1 - blendX) + hash(cellX + 1, cellY) * blendX;
    const bottom = hash(cellX, cellY + 1) * (1 - blendX) + hash(cellX + 1, cellY + 1) * blendX;
    return top * (1 - blendY) + bottom * blendY;
}

// How lit each point of the disc is, from the light on the sphere, the dark seas and the craters.
function moonTone(u: number, v: number, depth: number) {
    let tone = 0.46 + 0.5 * Math.max(0, -0.42 * u - 0.5 * v + 0.76 * depth);
    const seas = noise(u * 1.9 + 3, v * 1.9 + 7) * 0.6 + noise(u * 4.1 + 9, v * 4.1 + 2) * 0.28 + noise(u * 9 + 1, v * 9 + 5) * 0.12;
    tone -= 0.4 * smoothstep(0.44, 0.6, seas);
    MOON_CRATERS.forEach(([craterU, craterV, size]) => {
        const offsetU = u - craterU;
        const offsetV = v - craterV;
        const distance = Math.hypot(offsetU, offsetV) / size;
        if (distance < 1) tone -= 0.3 * (1 - distance * distance);
        if (distance > 0.8 && distance < 1.25 && offsetU + offsetV > 0) tone += 0.26 * (1 - Math.abs(distance - 1) / 0.25);
    });
    return tone;
}

// Draw the disc as engraved lines, the same way the painting is shaded: latitudes on the moon, rings on the sun.
function engraveDisc(context: CanvasRenderingContext2D, size: number, spacing: number, isSun: boolean) {
    const image = context.createImageData(size, size);
    const radius = size / 2 - 1;
    const tilt = 0.38;
    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            const u = (x + 0.5 - size / 2) / radius;
            const v = (y + 0.5 - size / 2) / radius;
            const reach = Math.hypot(u, v);
            if (reach > 1.02) continue;
            const depth = Math.sqrt(Math.max(0, 1 - reach * reach));
            const tone = isSun ? 0.62 + depth * 0.34 + (noise(u * 3, v * 3) - 0.5) * 0.2 : Math.min(1, Math.max(0.24, moonTone(u, v, depth) + 0.18));
            const latitude = Math.asin(Math.min(1, Math.max(-1, v * Math.cos(tilt) + u * Math.sin(tilt))));
            const wobble = (noise(u * 6, v * 6) - 0.5) * 0.5;
            const line = (isSun ? reach * 0.7 : latitude) * (radius / spacing) + wobble;
            const fromLine = Math.abs(line - Math.floor(line) - 0.5) * 2;
            let ink = 1 - smoothstep(tone - 0.2, tone + 0.2, fromLine);
            if (hash(x, y) > 0.965 - tone * 0.05) ink = Math.max(ink, 0.8);
            const rim = smoothstep(0.93, 0.985, reach) * Math.max(0.3, 0.5 - 0.5 * u - 0.6 * v);
            ink = Math.min(1, ink + rim);
            const pixel = (y * size + x) * 4;
            const shadow = isSun ? SUN_DARK : MOON_DARK;
            const light = isSun ? SUN_LIGHT : MOON_LIGHT;
            shadow.forEach((dark, channel) => {
                image.data[pixel + channel] = dark + (light[channel] - dark) * ink;
            });
            image.data[pixel + 3] = 255 * (1 - smoothstep(0.985, 1.015, reach));
        }
    }
    context.putImageData(image, 0, 0);
}

// Paint a soft cumulus once as a single shape, then shade its underside so the puffs read as one cloud.
function paintCloud(width: number) {
    const canvas = document.createElement("canvas");
    const height = Math.round(width * 0.5);
    canvas.width = Math.round(width);
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) return canvas;

    const puffs = 7;
    context.filter = "blur(3px)";
    context.fillStyle = "#ffffff";
    context.beginPath();
    for (let index = 0; index < puffs; index++) {
        const along = (index + 0.5) / puffs;
        const radius = height * (0.13 + 0.2 * Math.sin(along * Math.PI) * (0.8 + Math.random() * 0.35));
        const x = width * (0.1 + along * 0.8);
        const y = height * 0.62 - radius * 0.35;
        context.moveTo(x + radius, y);
        context.arc(x, y, radius, 0, Math.PI * 2);
    }
    context.fill();
    context.filter = "none";

    context.globalCompositeOperation = "source-atop";
    const shade = context.createLinearGradient(0, height * 0.34, 0, height * 0.78);
    shade.addColorStop(0, "rgba(176, 216, 243, 0)");
    shade.addColorStop(1, "rgba(176, 216, 243, .72)");
    context.fillStyle = shade;
    context.fillRect(0, 0, width, height);
    return canvas;
}

/** Hang an engraved moon in the night sky, or the sun by day, drawn once in colours sampled from the painting. */
export function FooterMoon() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const isDay = useIsDay();

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext("2d");
        const footer = canvas?.parentElement;
        const art = footer?.querySelector(".footer-art");
        if (!canvas || !context || !footer || !art || isDay === undefined) return;

        // Always draw at double size, so the lines stay fine instead of averaging out dark on standard screens.
        const ratio = Math.max(2, Math.min(window.devicePixelRatio || 1, 3));
        let drawnSize = 0;

        const fit = () => {
            const size = discSize(footer.clientWidth);
            const footerBounds = footer.getBoundingClientRect();
            const artBounds = art.getBoundingClientRect();
            canvas.style.width = `${size}px`;
            canvas.style.height = `${size}px`;
            canvas.style.left = `${footer.clientWidth * MOON_X - size / 2}px`;
            canvas.style.top = `${artBounds.top - footerBounds.top + artBounds.height * 0.13 - size / 2}px`;
            if (size === drawnSize) return;
            drawnSize = size;
            canvas.width = size * ratio;
            canvas.height = size * ratio;
            engraveDisc(context, size * ratio, 2.2 * ratio, isDay);
        };

        fit();
        const resize = new ResizeObserver(fit);
        resize.observe(footer);
        return () => {
            resize.disconnect();
            context.clearRect(0, 0, canvas.width, canvas.height);
        };
    }, [isDay]);

    return <canvas ref={canvasRef} className="footer-moon" aria-hidden="true" />;
}

/** Bend the lake in thin strips, then add spreading rings and the moon's broken reflection. */
export function FooterWater() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const isDay = useIsDay();

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext("2d");
        const art = canvas?.parentElement;
        const image = art?.querySelector<HTMLImageElement>(isDay ? ".footer-day" : ".footer-night");
        if (!canvas || !context || !art || !image || isDay === undefined || prefersStillness()) return;

        // A srcset image reports a density-adjusted size, but canvas reads its real pixels, so sample a plain copy.
        const source = new Image();
        let ready = false;
        let imageScale = 1;
        let left = 0;
        let top = 0;
        let waterTop = 0;
        let waterHeight = 0;
        let lastTime = 0;
        let nextRing = 0.4;
        let rings: Ring[] = [];

        const fit = () => {
            ready = false;
            if (!source.naturalWidth) return;
            const width = art.clientWidth;
            const height = art.clientHeight;
            imageScale = Math.max(width / source.naturalWidth, height / source.naturalHeight);
            left = (width - source.naturalWidth * imageScale) / 2;
            top = height - source.naturalHeight * imageScale;
            waterTop = top + source.naturalHeight * imageScale * WATERLINE;
            waterHeight = height - waterTop;
            canvas.width = width;
            canvas.height = Math.ceil(waterHeight);
            canvas.style.top = `${waterTop}px`;
            ready = true;
        };

        const drawRings = (seconds: number) => {
            nextRing -= seconds;
            if (nextRing <= 0) {
                nextRing = 0.5 + Math.random() * 1.1;
                rings.push({ x: Math.random() * canvas.width, y: 8 + Math.random() * (waterHeight - 12), age: 0, size: 26 + Math.random() * 46 });
            }
            context.lineWidth = 1;
            rings.forEach((ring) => {
                ring.age += seconds / 3;
                [0, 0.22].forEach((delay) => {
                    const growth = ring.age - delay;
                    if (growth <= 0) return;
                    context.strokeStyle = `rgba(${isDay ? "255, 255, 255" : "214, 236, 255"}, ${(isDay ? 0.7 : 0.5) * (1 - ring.age)})`;
                    context.beginPath();
                    context.ellipse(ring.x, ring.y, growth * ring.size * 2, growth * ring.size * 0.55, 0, 0, Math.PI * 2);
                    context.stroke();
                });
            });
            rings = rings.filter((ring) => ring.age < 1);
        };

        const drawMoonlight = (time: number) => {
            const centre = canvas.width * MOON_X;
            context.fillStyle = isDay ? SUN_GLINT : MOON_PEAK;
            for (let y = 3; y < waterHeight; y += 5) {
                const depth = y / waterHeight;
                const reach = 12 + depth * 46;
                const flicker = Math.sin(y * 1.7 + time * 3.1) * 0.5 + 0.5;
                context.globalAlpha = (isDay ? 0.2 + flicker * 0.5 : 0.08 + flicker * 0.22) * (1 - depth * 0.45);
                context.fillRect(centre + Math.sin(y * 0.5 + time * 1.4) * reach * 0.5 - reach * flicker * 0.5, y, reach * flicker + 3, 1.5);
            }
            context.globalAlpha = 1;
        };

        const stop = whileVisible(art, (time) => {
            const seconds = Math.min(time - lastTime, 0.1);
            lastTime = time;
            if (!ready) return;
            context.clearRect(0, 0, canvas.width, canvas.height);
            for (let y = 0; y < waterHeight; y += STRIP) {
                const depth = y / waterHeight;
                const slide = (Math.sin(y * 0.2 + time * 1.7) + Math.sin(y * 0.07 - time * 1.1) * 0.7) * (0.9 + depth * 6);
                const lift = Math.sin(y * 0.33 + time * 2.3) * depth * 2.4;
                context.drawImage(source, -left / imageScale, (waterTop + y + lift - top) / imageScale, canvas.width / imageScale, STRIP / imageScale, slide, y, canvas.width, STRIP);
            }
            drawMoonlight(time);
            drawRings(seconds);
        });

        const copySource = () => {
            source.src = image.currentSrc;
        };

        source.onload = fit;
        if (image.complete && image.currentSrc) copySource();
        else image.addEventListener("load", copySource, { once: true });

        const resize = new ResizeObserver(fit);
        resize.observe(art);
        return () => {
            stop();
            resize.disconnect();
            image.removeEventListener("load", copySource);
            context.clearRect(0, 0, canvas.width, canvas.height);
        };
    }, [isDay]);

    return <canvas ref={canvasRef} className="footer-water" aria-hidden="true" />;
}

/** Fill the night with stars, meteors, fireflies and lit windows, or the day with sun rays and clouds. Petals and birds pass through both, and birds burn if the dragon catches them. */
export function FooterSky() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const isDay = useIsDay();

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext("2d");
        const footer = canvas?.parentElement;
        const art = footer?.querySelector(".footer-art");
        if (!canvas || !context || !footer || !art || isDay === undefined) return;

        const burns = createBurns(3);
        let clouds: Cloud[] = [];
        let stars: Star[] = [];
        let fireflies: Firefly[] = [];
        let petals: Petal[] = [];
        let flock: Bird[] = [];
        let meteor: Meteor | null = null;
        let flockX = -60;
        let flockY = 0;
        let nextFlock = 3;
        let nextMeteor = 4;
        let lastTime = 0;
        let skyBottom = 0;
        let artTop = 0;
        let artHeight = 0;
        let map = coverMap(1, 1);

        const newPetal = (anywhere: boolean): Petal => ({
            x: Math.random() * canvas.width * 1.2 - canvas.width * 0.2,
            y: anywhere ? Math.random() * canvas.height : -12,
            speed: 26 + Math.random() * 34,
            sway: 16 + Math.random() * 30,
            spin: 0.7 + Math.random() * 1.6,
            phase: Math.random() * 6,
            size: 3 + Math.random() * 3.5,
        });

        const fit = () => {
            canvas.width = footer.clientWidth;
            canvas.height = footer.clientHeight;
            const footerBounds = footer.getBoundingClientRect();
            const artBounds = art.getBoundingClientRect();
            artTop = artBounds.top - footerBounds.top;
            artHeight = artBounds.height;
            map = coverMap(artBounds.width, artHeight);
            skyBottom = artTop + artHeight * 0.26;
            stars = Array.from({ length: Math.round((canvas.width * skyBottom) / 5200) }, () => ({
                x: Math.random() * canvas.width,
                y: Math.random() * skyBottom,
                size: Math.random() < 0.22 ? 2 : 1,
                phase: Math.random() * 6,
                speed: 0.8 + Math.random() * 2.4,
            }));
            fireflies = Array.from({ length: canvas.width < 640 ? 10 : 26 }, () => ({
                x: Math.random() * canvas.width,
                y: artTop + artHeight * (0.4 + Math.random() * 0.4),
                phase: Math.random() * 6,
                drift: 0.25 + Math.random() * 0.6,
            }));
            petals = Array.from({ length: canvas.width < 640 ? 9 : 20 }, () => newPetal(true));
            clouds = !isDay ? [] : Array.from({ length: canvas.width < 640 ? 3 : 6 }, (_, index) => ({
                x: (index / 6) * canvas.width * 1.2 + Math.random() * 90,
                y: index % 2 ? 18 + Math.random() * 40 : skyBottom * (0.62 + Math.random() * 0.2),
                speed: 5 + Math.random() * 9,
                image: paintCloud(120 + Math.random() * 170),
            }));
        };

        const glow = (x: number, y: number, radius: number, colour: string, strength: number) => {
            const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
            gradient.addColorStop(0, `rgba(${colour}, ${strength})`);
            gradient.addColorStop(1, `rgba(${colour}, 0)`);
            context.fillStyle = gradient;
            context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
        };

        const drawSunRays = (time: number) => {
            const size = discSize(canvas.width);
            const x = canvas.width * MOON_X;
            const y = artTop + artHeight * 0.13;
            glow(x, y, size * 2.3, "255, 214, 130", 0.34);
            context.fillStyle = "rgba(255, 190, 84, .62)";
            for (let index = 0; index < 16; index++) {
                const angle = time * 0.07 + (index / 16) * Math.PI * 2;
                const inner = size * 0.6;
                const outer = size * (index % 2 ? 0.8 : 0.96);
                context.beginPath();
                context.moveTo(x + Math.cos(angle - 0.055) * inner, y + Math.sin(angle - 0.055) * inner);
                context.lineTo(x + Math.cos(angle) * outer, y + Math.sin(angle) * outer);
                context.lineTo(x + Math.cos(angle + 0.055) * inner, y + Math.sin(angle + 0.055) * inner);
                context.fill();
            }
        };

        const drawBird = (x: number, y: number, up: boolean) => {
            const wing = up ? -2 : 1;
            context.fillRect(x, y, 2, 2);
            context.fillRect(x - 3, y + wing, 3, 1);
            context.fillRect(x + 2, y + wing, 3, 1);
            context.fillRect(x - 6, y + wing * 2, 3, 1);
            context.fillRect(x + 5, y + wing * 2, 3, 1);
        };

        const draw = (time: number) => {
            const seconds = Math.min(time - lastTime, 0.1);
            lastTime = time;
            context.clearRect(0, 0, canvas.width, canvas.height);

            if (isDay) {
                drawSunRays(time);
                clouds.forEach((cloud) => {
                    cloud.x += cloud.speed * seconds;
                    if (cloud.x > canvas.width + 20) cloud.x = -cloud.image.width;
                    context.globalAlpha = 0.86;
                    context.drawImage(cloud.image, Math.round(cloud.x), Math.round(cloud.y));
                    context.globalAlpha = 1;
                });
            } else {
                context.fillStyle = "#cfe8ff";
                stars.forEach((star) => {
                    context.globalAlpha = 0.42 + 0.42 * Math.sin(time * star.speed + star.phase);
                    context.fillRect(Math.round(star.x), Math.round(star.y), star.size, star.size);
                });
                context.globalAlpha = 1;
            }

            nextMeteor -= seconds;
            if (!isDay && !meteor && nextMeteor <= 0) {
                meteor = { x: canvas.width * (0.3 + Math.random() * 0.6), y: skyBottom * Math.random() * 0.45, age: 0 };
                nextMeteor = 6 + Math.random() * 9;
            }
            if (meteor) {
                meteor.age += seconds / 0.9;
                const headX = meteor.x - meteor.age * 340;
                const headY = meteor.y + meteor.age * 150;
                const trail = context.createLinearGradient(headX, headY, headX + 110, headY - 48);
                trail.addColorStop(0, `rgba(235, 246, 255, ${0.95 * (1 - meteor.age)})`);
                trail.addColorStop(1, "rgba(235, 246, 255, 0)");
                context.strokeStyle = trail;
                context.lineWidth = 1.5;
                context.beginPath();
                context.moveTo(headX, headY);
                context.lineTo(headX + 110, headY - 48);
                context.stroke();
                if (meteor.age >= 1) meteor = null;
            }

            if (!isDay) LIGHTS.forEach((light, index) => {
                const flicker = 0.62 + Math.sin(time * 5.3 + index * 2) * 0.12 + Math.sin(time * 11.7 + index) * 0.08;
                const x = map.left + light.x * IMAGE_WIDTH * map.scale;
                const y = artTop + map.top + light.y * IMAGE_HEIGHT * map.scale;
                glow(x, y, light.size * Math.max(map.scale * 1.6, 0.8), "255, 196, 112", flicker * 0.62);
            });

            if (!isDay) fireflies.forEach((fly) => {
                const shine = Math.max(0, Math.sin(time * 1.5 + fly.phase));
                const x = fly.x + Math.sin(time * fly.drift + fly.phase) * 34;
                const y = fly.y + Math.cos(time * fly.drift * 1.4 + fly.phase) * 18;
                glow(x, y, 11, "255, 224, 150", shine * 0.55);
                context.fillStyle = `rgba(255, 240, 200, ${shine})`;
                context.fillRect(x - 1, y - 1, 2, 2);
            });

            petals.forEach((petal, index) => {
                petal.y += petal.speed * seconds;
                petal.x += (24 + Math.sin(time * 0.6 + petal.phase) * petal.sway) * seconds;
                const turn = Math.sin(time * petal.spin + petal.phase);
                context.fillStyle = index % 3 === 0 ? "rgba(255, 196, 214, .9)" : isDay ? "rgba(255, 255, 255, .92)" : "rgba(226, 240, 255, .78)";
                context.beginPath();
                context.ellipse(petal.x, petal.y, petal.size, petal.size * (0.28 + Math.abs(turn) * 0.5), time * petal.spin + petal.phase, 0, Math.PI * 2);
                context.fill();
                if (petal.y > canvas.height + 10 || petal.x > canvas.width + 20) petals[index] = newPetal(false);
            });

            context.globalAlpha = 0.9;
            context.fillStyle = isDay ? "#27455f" : "#cfe8ff";
            nextFlock -= seconds;
            if (flock.length === 0 && nextFlock <= 0) {
                flockX = -60;
                flockY = artTop + artHeight * (0.03 + Math.random() * 0.17);
                flock = Array.from({ length: 4 + Math.floor(Math.random() * 4) }, (_, index) => ({ offset: (index % 2 ? 1 : -1) * index * 7, lag: index * 15 }));
            }
            if (flock.length > 0) {
                flockX += seconds * 92;
                if (flameActive()) {
                    const bounds = footer.getBoundingClientRect();
                    flock = flock.filter((bird) => {
                        const x = flockX - bird.lag;
                        const y = flockY + bird.offset;
                        if (!inFlame(x + bounds.left, y + bounds.top)) return true;
                        burns.ignite(x, y, 92, 0);
                        return false;
                    });
                }
                flock.forEach((bird, index) => drawBird(Math.round(flockX - bird.lag), Math.round(flockY + bird.offset), Math.sin(time * 8 + index) > 0));
                if (flock.length === 0 || flockX - 120 > canvas.width) {
                    flock = [];
                    nextFlock = 5 + Math.random() * 8;
                }
            }
            context.globalAlpha = 1;
            burns.step(context, seconds);
        };

        fit();
        const resize = new ResizeObserver(fit);
        resize.observe(footer);
        const clear = () => context.clearRect(0, 0, canvas.width, canvas.height);
        if (prefersStillness()) {
            draw(1);
            return () => {
                resize.disconnect();
                clear();
            };
        }

        const stop = whileVisible(footer, draw);
        return () => {
            stop();
            resize.disconnect();
            clear();
        };
    }, [isDay]);

    return <canvas ref={canvasRef} className="footer-sky" aria-hidden="true" />;
}
