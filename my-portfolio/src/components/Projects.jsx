import useLanguage from "../hooks/useLanguage";
import projects from "../data/projects.json";
import { Github, ArrowUpRight } from "./Icons";
import DailySpend from "./DailySpend";
import { Heading, Achievements, Tags } from "./Shared";

export default function Projects() {
    const { t } = useLanguage();
    return <section id="projects" className="shell section">
        <Heading title="Projects" number="04" />
        <DailySpend />
        <h3 className="more">{t("More projects")}</h3>
        {projects.map(project => <article className="record split project" key={project.title}>
            <div>
                <p className="category">{t(project.category)}</p>
                <h3>{t(project.title)}</h3>
                <p className="small">{t(project.role)}</p>
                <div className="metric"><strong>{project.keyMetric.value}</strong> {t(project.keyMetric.label)}</div>
                {project.github && <a className="text-link" href={project.github}><Github size={18} /> GitHub <ArrowUpRight size={16} /></a>}
            </div>
            <div>
                <p className="summary">{t(project.summary)}</p>
                <Achievements items={project.details} />
                <Tags items={project.tech} />
            </div>
        </article>)}
    </section>;
}
