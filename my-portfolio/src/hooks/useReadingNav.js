import { useEffect, useRef, useState } from "react";

export default function useReadingNav() {
    const nav = useRef(null);
    const [active, setActive] = useState("hero");
    const [docked, setDocked] = useState(false);

    useEffect(() => {
        const header = nav.current;
        const sections = [...document.querySelectorAll("main > section")];
        // The header first moves with the page, then stays at the viewport edge.
        const measureInset = () => parseFloat(getComputedStyle(header).marginTop) || 0;
        let inset = measureInset();
        let frame = 0;
        const update = () => {
            frame = 0;
            const height = document.documentElement.scrollHeight - window.innerHeight;
            const y = Math.max(0, Math.min(window.scrollY, height));
            const end = height > 0 && y >= height - 2;
            const current = sections.findLast(el => el.getBoundingClientRect().top <= 140);
            setActive(end ? "contact" : current?.id ?? "hero");
            header.style.setProperty("--read", height > 0 ? y / height : 0);
            setDocked(y >= inset);
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        const resize = () => {
            inset = measureInset();
            schedule();
        };
        update();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", resize);
        const observer = window.ResizeObserver && new ResizeObserver(schedule);
        observer?.observe(document.body);
        return () => {
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", resize);
            observer?.disconnect();
            cancelAnimationFrame(frame);
        };
    }, []);

    useEffect(() => {
        const list = nav.current.querySelector(".nav-links");
        const current = list.querySelector("[aria-current]");
        if (!current) return;
        const measure = () => {
            list.style.setProperty("--marker-left", current.offsetLeft + "px");
            list.style.setProperty("--marker-width", current.offsetWidth + "px");
        };
        measure();
        if (!window.ResizeObserver) return;
        const observer = new ResizeObserver(measure);
        observer.observe(list);
        observer.observe(current);
        return () => observer.disconnect();
    }, [active]);

    return { nav, active, docked };
}
