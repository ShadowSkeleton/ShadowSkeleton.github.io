import useLanguage from "../hooks/useLanguage";
import positions from "../data/experience.json";
import { Heading, Tags, Achievements } from "./Shared";

const logos = {
    rpi: "/media/logo-rpi-white.png",
    // https://commons.wikimedia.org/wiki/File:Seal_of_the_Chinese_Academy_of_Sciences.png
    cas: "/media/logo-cas.png",
    // https://commons.wikimedia.org/wiki/File:Haier_logo.svg
    haier: "/media/logo-haier.svg",
};

export default function Experience() {
    const { t } = useLanguage();
    return <section id="experience" className="shell section">
        <Heading title="Experience" number="03" />
        {positions.map(job => <article className="record split" key={job.role}>
            <div className="job-meta">
                {logos[job.employer] && <img src={logos[job.employer]} className={job.employer}
                    width="70" height="44" alt="" loading="lazy" />}
                <p>{t(job.date)}</p><p>{t(job.location)}</p>
            </div>
            <div>
                <h3>{t(job.organization)} <span className="job-title">{t(job.role)}</span></h3>
                <Achievements items={job.details} />
                <Tags items={job.tech} />
            </div>
        </article>)}
    </section>;
}
