import { ArrowDown, MapPin, GraduationCap } from "@phosphor-icons/react";
import { person } from "../data/profile.json";
import useLanguage from "../hooks/useLanguage";
import { Profiles, ResumeLink } from "./Shared";
import Portrait from "./Portrait";
import Skyline from "./Skyline";

export default function Hero() {
    const { t } = useLanguage();
    return <section id="hero" className="hero">
        <div className="shell hero-grid">
            <div className="hero-copy">
                <p className="status"><i />{t(person.status)}</p>
                <h1>{person.name}<span aria-hidden="true">.</span></h1>
                <p className="role">{t(person.headline)}</p>
                <p className="tagline">{t(person.tagline)}</p>
                <div className="meta">
                    <span><MapPin size={18} />{t(person.location)}</span>
                    <span><GraduationCap size={19} />{t("M.S. in Information Systems at NYU")}</span>
                </div>
                <div className="actions">
                    <a href="#projects" className="button primary">{t("View my work")} <ArrowDown size={18} /></a>
                    <ResumeLink /><Profiles />
                </div>
            </div>
            <Portrait />
        </div>
        <Skyline />
    </section>;
}
