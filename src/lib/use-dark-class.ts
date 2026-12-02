import { useSyncExternalStore } from "react";

// The theme toggle changes the class on <html> first and tells React afterwards, so anything drawn in
// script reads the class itself and switches in the same frame as the CSS.
const subscribe = (onChange: () => void) => {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
};
const getSnapshot = () => document.documentElement.classList.contains("dark");
// The server cannot know the visitor's theme, so callers wait for the browser's answer.
const getServerSnapshot = () => undefined;

/** Whether the page is drawn dark right now, or undefined before the page has loaded in the browser. */
export const useDarkClass = (): boolean | undefined => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
