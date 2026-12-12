import { useEffect, useState } from "react";
import { ArrowUp, Copy, Check, EnvelopeSimple } from "@phosphor-icons/react";
import { person } from "../data/profile.json";
import useLanguage from "../hooks/useLanguage";
import { Profiles, ResumeLink } from "./Shared";

function legacyCopy() {
    const field = document.createElement("textarea");
    const previous = document.activeElement;
    field.value = person.email;
    field.readOnly = true;
    field.style.cssText = "position:fixed;top:0;opacity:0";
    document.body.append(field);
    try {
        field.select();
        return document.execCommand("copy");
    } catch {
        return false;
    } finally {
        field.remove();
        previous?.focus({ preventScroll: true });
    }
}

export default function Contact() {
    const { t } = useLanguage();
    const [status, setStatus] = useState("");
    const copied = status === "Copied";
    useEffect(() => {
        if (!status) return;
        const timer = setTimeout(() => setStatus(""), copied ? 2200 : 5000);
        return () => clearTimeout(timer);
    }, [status, copied]);
    async function copy() {
        try {
            await navigator.clipboard.writeText(person.email);
            setStatus("Copied");
        } catch {
            setStatus(legacyCopy() ? "Copied" : "Copy failed. Use Email me to open your mail app.");
        }
    }
    return <section id="contact" className="shell section">
        <h2>{t("Get in touch")}.</h2>
        <p>{t("Have a software role, a project, or an idea to discuss? I’d be glad to hear from you.")}</p>
        <div className="contact-row">
            <div className="email">
                <a className="button primary" href={"mailto:" + person.email}><EnvelopeSimple size={19} />{t("Email me")}</a>
                <button className="button secondary" onClick={copy}>
                    {copied ? <Check size={18} /> : <Copy size={18} />}{t(copied ? "Copied" : "Copy email")}
                </button>
                <span role="status" className={copied ? "sr-only" : ""}>{status && t(status)}</span>
            </div>
            <div className="actions"><ResumeLink /><Profiles /></div>
        </div>
        <footer className="site-footer"><span>© {new Date().getFullYear()} {t("Jingrui Feng. All rights reserved.")}</span>
            <a className="text-link" href="#hero">{t("Back to top")} <ArrowUp size={17} /></a>
        </footer>
    </section>;
}
