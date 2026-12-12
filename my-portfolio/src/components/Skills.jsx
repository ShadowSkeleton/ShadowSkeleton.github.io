import { skills } from "../data/profile.json";
import useLanguage from "../hooks/useLanguage";
import { Heading } from "./Shared";
import {
    SiPython, SiC, SiCplusplus, SiJavascript, SiTypescript, SiSwift, SiPhp, SiHtml5, SiCss3,
    SiReact, SiNodedotjs, SiExpress, SiFlask, SiFlutter, SiPostgresql, SiMongodb, SiDocker,
    SiKubernetes, SiTekton, SiGithubactions, SiGit, SiPytorch, SiApple,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import {
    Database, Cloud, Table, Infinity as Continuous, PlugsConnected, Graph, Scan,
    Browsers, HardDrives, Stack, BracketsCurly, Cube, ArrowsClockwise, DeviceMobile,
} from "@phosphor-icons/react";

const icons = {
    Python: [SiPython, "#3776ab"], Java: [FaJava, "#b84423"], C: [SiC, "#5677a2"], "C++": [SiCplusplus, "#1961a7"],
    JavaScript: [SiJavascript, "#b18408"], TypeScript: [SiTypescript, "#3178c6"], Swift: [SiSwift, "#df4e21"],
    SQL: [Table], PHP: [SiPhp, "#686db0"], HTML: [SiHtml5, "#d64923"], CSS: [SiCss3, "#1572b6"],
    React: [SiReact, "#027e9c"], "Node.js": [SiNodedotjs, "#3e8640"], Express: [SiExpress], Flask: [SiFlask],
    Flutter: [SiFlutter, "#087bc1"], SwiftUI: [DeviceMobile, "#1978ce"],
    PostgreSQL: [SiPostgresql, "#336791"], MongoDB: [SiMongodb, "#18874a"], SwiftData: [Database], CloudKit: [Cloud, "#147ccd"],
    Docker: [SiDocker, "#187bcb"], Kubernetes: [SiKubernetes, "#326ce5"], Tekton: [SiTekton, "#9654af"],
    "GitHub Actions": [SiGithubactions, "#2873bf"], "CI/CD": [Continuous], Git: [SiGit, "#db4932"], "REST API": [PlugsConnected],
    PyTorch: [SiPytorch, "#d54e31"], "Transformer models": [Graph], "Apple Foundation Models": [SiApple], Vision: [Scan],
    Frontend: [Browsers], Backend: [HardDrives], "Full-stack": [Stack], API: [BracketsCurly],
    "Object-Oriented Programming": [Cube], "Agile Methodology": [ArrowsClockwise],
};

export default function Skills() {
    const { t } = useLanguage();
    return <section className="shell section split" id="skills">
        <Heading title="Technical skills" number="05" />
        <dl>{Object.entries(skills).map(([group, items]) =>
            <div className="skill" key={group}>
                <dt>{t(group)}</dt>
                <dd>{items.map(item => {
                    const [Icon, color] = icons[item] ?? [BracketsCurly];
                    return <span key={item} className="skill-item" style={{ "--brand": color }}>
                        <Icon aria-hidden="true" size={19} />{t(item)}
                    </span>;
                })}</dd>
            </div>)}</dl>
    </section>;
}
