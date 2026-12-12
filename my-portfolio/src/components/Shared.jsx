import { DownloadSimple, GithubLogo, LinkedinLogo } from "@phosphor-icons/react";
import { person } from "../data/profile.json";
import useLanguage from "../hooks/useLanguage";

export function ResumeLink() {
    const { t } = useLanguage();
    return <a className="button secondary" href={person.resumePdf} download="jingrui_feng_resume.pdf">
        {t("Résumé (PDF)")} <DownloadSimple size={18} />
    </a>;
}

export function Profiles() {
    return <div className="profiles">
        <a className="icon-button" aria-label="GitHub" title="GitHub" href={person.links.github}><GithubLogo size={23} /></a>
        <a className="icon-button" aria-label="LinkedIn" title="LinkedIn" href={person.links.linkedin}><LinkedinLogo size={23} /></a>
    </div>;
}

export function Heading({ title, number }) {
    const { t } = useLanguage();
    return <div className="section-heading">
        <span className="section-number" aria-hidden="true">{number}</span>
        <h2>{t(title)}</h2>
    </div>;
}

export function Tags({ items }) {
    const { t } = useLanguage();
    return <ul className="tags">{items.map(item => <li key={item}>{t(item)}</li>)}</ul>;
}

export function Achievements({ items }) {
    const { t } = useLanguage();
    return <ul className="detail-list">{items.map(item => <li key={item}>{t(item)}</li>)}</ul>;
}
