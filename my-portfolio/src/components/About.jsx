import useLanguage from "../hooks/useLanguage";
import { about, interests } from "../data/profile.json";
import { Heading } from "./Shared";

export default function About() {
    const { t } = useLanguage();
    return <section id="about" className="shell section split">
        <div><Heading title="About me" number="01" />
            <ul className="interests">{interests.map(item => <li key={item}>{t(item)}</li>)}</ul>
        </div>
        <div className="bio">{about.map(line => <p key={line}>{t(line)}</p>)}</div>
    </section>;
}
