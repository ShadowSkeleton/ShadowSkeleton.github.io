import { useEffect, useRef, useState } from "react";

function readTheme() {
    try {
        const value = localStorage.getItem("theme");
        if (value === "light" || value === "dark") return value;
    } catch { /* Follow the system when storage is unavailable. */ }
    return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function useTheme() {
    const [theme, setTheme] = useState("light");
    const transition = useRef(null);
    useEffect(() => {
        const media = matchMedia("(prefers-color-scheme: dark)");
        function sync(event) {
            if (event?.type === "storage" && event.key && event.key !== "theme") return;
            const value = readTheme();
            transition.current?.skipTransition();
            transition.current = null;
            document.documentElement.classList.toggle("dark", value === "dark");
            setTheme(value);
        }
        sync();
        media.addEventListener("change", sync);
        window.addEventListener("storage", sync);
        return () => {
            media.removeEventListener("change", sync);
            window.removeEventListener("storage", sync);
            transition.current?.skipTransition();
            transition.current = null;
        };
    }, []);

    function toggleTheme() {
        const next = theme === "dark" ? "light" : "dark";
        const root = document.documentElement;
        setTheme(next);
        try { localStorage.setItem("theme", next); } catch { /* In-memory preference. */ }

        transition.current?.skipTransition();
        transition.current = null;
        const apply = () => root.classList.toggle("dark", next === "dark");
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
            apply();
        } else if (document.startViewTransition) {
            // Only the most recent click can commit a pending snapshot.
            const change = document.startViewTransition(() => {
                if (transition.current === change) apply();
            });
            transition.current = change;
            // A resize or a second click can cancel the snapshots. The update
            // callback still runs, so keep the latest theme and skip the fade.
            change.ready.catch(() => {});
            change.finished.then(() => {
                if (transition.current === change) transition.current = null;
            });
        } else {
            apply();
            document.querySelector("main")?.animate?.(
                [{ filter: "blur(0)" }, { filter: "blur(3px)", offset: .32 }, { filter: "blur(0)" }],
                { duration: 650, easing: "ease-in-out" }
            );
        }
    }
    return { theme, toggleTheme };
}
