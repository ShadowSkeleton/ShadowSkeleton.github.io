import { useEffect } from "react";

export default function useReveal() {
    useEffect(() => {
        // Hash links work natively in the pre-rendered build. Dev mounts after navigation.
        if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
        if (matchMedia("(prefers-reduced-motion: reduce)").matches || !window.IntersectionObserver) return;
        const observer = new IntersectionObserver(entries => {
            for (const { isIntersecting, target } of entries) {
                if (!isIntersecting) continue;
                target.classList.add("reveal-enter");
                observer.unobserve(target);
            }
        });
        document.querySelectorAll(".section-heading, .school, .record, .feature-copy, .tour, .engineering, .skill, .cert, .camera-roll, .counter")
            .forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, []);
}
