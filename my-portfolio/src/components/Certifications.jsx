import { ArrowUpRight } from "./Icons";
import { certifications } from "../data/profile.json";
import useLanguage from "../hooks/useLanguage";
import { Heading } from "./Shared";

export default function Certifications() {
    const { t } = useLanguage();
    return <section className="shell section split" id="certifications">
        <Heading title="Certifications" number="06" />
        <div>{certifications.map(cert =>
            <article className="cert" key={cert.name}>
                <div><h3>{t(cert.name)}</h3><p>{t(cert.issuer)} · {t(cert.issued)}</p></div>
                {cert.url && <a className="text-link" href={cert.url}>{t("View credential")} <ArrowUpRight size={16} /></a>}
            </article>)}</div>
    </section>;
}
