import { useEffect, useRef, useState } from "react";
import { List, X, ArrowUpRight } from "@phosphor-icons/react";
import LanguageToggle from "./LanguageToggle";
import useReadingNav from "../hooks/useReadingNav";
import "./Navigation.css";
import ThemeToggle from "./ThemeToggle";
import useLanguage from "../hooks/useLanguage";
import { TRANSLATION_ENABLED } from "../config/features";

const links = ["About", "Education", "Experience", "Projects", "Skills", "Certifications", "Life"];
export default function Navbar() {
    const { t } = useLanguage();
    const { nav, active, docked } = useReadingNav();
    const [open, setOpen] = useState(false);
    const trigger = useRef(null);
    function navigate() {
        setOpen(false);
    }
    useEffect(() => {
        if (!open) return;
        const close = () => setOpen(false);
        const outside = e => { if (!nav.current.contains(e.target)) close(); };
        const escape = e => {
            if (e.key === "Escape") { close(); trigger.current.focus(); }
        };
        const media = matchMedia("(min-width: 1040px)");
        media.addEventListener("change", close);
        document.addEventListener("keydown", escape);
        document.addEventListener("pointerdown", outside);
        return () => {
            media.removeEventListener("change", close);
            document.removeEventListener("keydown", escape);
            document.removeEventListener("pointerdown", outside);
        };
    }, [open, nav]);

    return <header className={`site-header${docked ? " is-docked" : ""}`} ref={nav}
        onBlur={e => { if (e.relatedTarget && !nav.current.contains(e.relatedTarget)) setOpen(false); }}>
        <nav className="shell nav-inner" aria-label={t("Main navigation")}>
            <a className="brand" href="#hero" onClick={navigate} aria-label={t("Jingrui Feng, home")}>
                <img src="/favicon.svg" width="38" height="38" alt="" /><span>Jingrui Feng</span>
            </a>
            <div className="nav-actions">
                {TRANSLATION_ENABLED && <LanguageToggle />}
                <ThemeToggle />
                <a href="#contact" className="button primary" aria-current={active === "contact" ? "location" : undefined} onClick={navigate}>{t("Get in touch")} <ArrowUpRight size={16} /></a>
                <button ref={trigger} className="icon-button menu-toggle" aria-label={t(open ? "Close navigation" : "Open navigation")}
                    aria-expanded={open} aria-controls="navigation-links" onClick={() => setOpen(!open)}>
                    {open ? <X size={22} /> : <List size={22} />}
                </button>
            </div>
            <ul id="navigation-links" className={open ? "nav-links is-open" : "nav-links"}>
                {links.map(label => {
                    const id = label.toLowerCase();
                    return <li key={id}><a href={"#" + id} aria-current={active === id ? "location" : undefined}
                        onClick={navigate}>{t(label)}</a></li>;
                })}
            </ul>
        </nav>
    </header>;
}
