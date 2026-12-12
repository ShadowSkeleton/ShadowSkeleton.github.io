import useLanguage from "./hooks/useLanguage";
import useReveal from "./hooks/useReveal";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Hobbies from "./components/Hobbies";
import Contact from "./components/Contact";
import "./App.css";

export default function App() {
    const { t } = useLanguage();
    useReveal();
    return <>
        <a className="skip-link" href="#main">{t("Skip to content")}</a>
        <Navbar />
        <main id="main" tabIndex={-1}>
            <Hero /><About /><Education /><Experience /><Projects />
            <Skills /><Certifications /><Hobbies /><Contact />
        </main>
    </>;
}
