import useLanguage from "../hooks/useLanguage";
import { education } from "../data/profile.json";
import { Heading } from "./Shared";

export default function Education() {
    const { t } = useLanguage();
    return <section id="education" className="shell section">
        <Heading title="Education" number="02" />
        <div className="schools">
            {education.map(({ school, unit, degree, dates, location, gpa, honors, coursework }) =>
                <article key={school} className="school">
                    <div className="school-top">
                        {unit ? <div className="school-brand">
                            <span className="nyu"><img loading="lazy" src="/media/logo-nyu-courant.png" alt="NYU" /></span>
                            <span>{t(unit)}</span>
                        </div> : <img className="rpi" loading="lazy" src="/media/logo-rpi-white.png" alt="RPI" />}
                        <span>{t(dates)}</span>
                    </div>
                    <h3>{t(school)}</h3>
                    <p>{t(degree)}</p>
                    <p className="small">{t(location)} · GPA {gpa}{honors && " · " + t(honors[0])}</p>
                    <details>
                        <summary>{t("Relevant coursework")}</summary>
                        <p>{coursework.map(course => t(course)).join(", ")}</p>
                    </details>
                </article>)}
        </div>
    </section>;
}
