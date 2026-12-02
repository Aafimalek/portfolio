import { flushSync } from "react-dom";

type Theme = "light" | "dark";

const DURATION = 760;
const EASING = "cubic-bezier(.22, 1, .36, 1)";

// Put the theme's class on the page, with transitions off so nothing eases between the two snapshots.
// Colours come from CSS, so this is all the page needs to draw the new theme.
function paint(theme: Theme) {
    const root = document.documentElement;
    const freeze = document.createElement("style");
    freeze.textContent = "*, *::before, *::after { transition: none !important; }";
    document.head.append(freeze);
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("light", theme === "light");
    root.style.colorScheme = theme;
    void getComputedStyle(root).color;
    requestAnimationFrame(() => requestAnimationFrame(() => freeze.remove()));
}

/** Change the theme by growing the new one out of a point, such as the toggle that was pressed, until it covers the screen. */
export function revealTheme(theme: Theme, origin: { x: number; y: number }, save: (theme: Theme) => void) {
    const root = document.documentElement;
    // A second press during the reveal would read the old theme, so it waits for this one to finish.
    if ("themeTransition" in root.dataset) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (typeof document.startViewTransition !== "function" || still) {
        paint(theme);
        save(theme);
        return;
    }

    // The reanimator reads this, so it leaves the page alone while the circle does the work.
    root.dataset.themeTransition = "";
    const transition = document.startViewTransition(() => paint(theme));
    const radius = Math.hypot(Math.max(origin.x, window.innerWidth - origin.x), Math.max(origin.y, window.innerHeight - origin.y));
    transition.ready
        .then(() => {
            root.animate(
                { clipPath: [`circle(0px at ${origin.x}px ${origin.y}px)`, `circle(${radius}px at ${origin.x}px ${origin.y}px)`] },
                { duration: DURATION, easing: EASING, pseudoElement: "::view-transition-new(root)" },
            );
        })
        .catch(() => undefined);

    // React learns the new theme once the circle has finished, so re-rendering never holds up the reveal.
    const done = () => {
        flushSync(() => save(theme));
        delete root.dataset.themeTransition;
    };
    transition.finished.then(done, done);
}
