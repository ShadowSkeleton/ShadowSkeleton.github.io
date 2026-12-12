import { useEffect, useState } from "react";
import { TerminalWindow, X } from "@phosphor-icons/react";
import useLanguage from "../hooks/useLanguage";

const lines = [
    ["whoami", "Jingrui Feng, independent developer."],
    ["brew pour-over", "Dependency installed.", "cup"],
    ["shoot --after-dark", "1 photo saved to ~/nights.", "camera"],
    ["ship dailyspend", "Live on the App Store.", "phone"],
    ["open jingruifeng.dev"],
];
const sprites = {
    cup: "M3 0h1v2H3zm4 0h1v2H7zM1 3h10v1h3v5h-3v2H2v-1H1zm10 2v3h2V5zM0 12h13v1H0z",
    camera: "M4 1h6v2h4v9H0V3h4zm1 4v1H4v3h1v1h4V9h1V6H9V5zm1 2h2v1H6zm5-3h2v1h-2z",
    phone: "M3 0h8v1h1v12h-1v1H3v-1H2V1h1zm1 2v9h6V2zm2 10v1h2v-1z",
};
const tiles = Array.from({ length: 144 }, (_, i) => Math.hypot(i % 12 - 7, Math.floor(i / 12) - 9));

export default function Portrait() {
    const { t } = useLanguage();
    const [playing, setPlaying] = useState(false);
    useEffect(() => {
        if (location.hash || new URLSearchParams(location.search).has("nointro") ||
            matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        try {
            if (sessionStorage.getItem("jf-intro")) return;
            sessionStorage.setItem("jf-intro", "seen");
        } catch { return; }
        setPlaying(true);
    }, []);
    useEffect(() => {
        if (!playing) return;
        const stop = () => setPlaying(false);
        const key = event => { if (event.key === "Escape") stop(); };
        const media = matchMedia("(prefers-reduced-motion: reduce)");
        const end = setTimeout(stop, 4080);
        media.addEventListener("change", stop);
        window.addEventListener("keydown", key);
        window.addEventListener("scroll", stop, { once: true });
        return () => {
            clearTimeout(end);
            media.removeEventListener("change", stop);
            window.removeEventListener("keydown", key);
            window.removeEventListener("scroll", stop);
        };
    }, [playing]);

    const label = t(playing ? "Skip intro" : "Replay intro");
    return <div className="portrait">
        <img src="/profile-portrait.jpg" alt="Jingrui Feng" width="800" height="1200" fetchPriority="high" />
        {playing && <div className="intro" aria-hidden="true">
            <div className="tiles">{tiles.map((distance, i) =>
                <i key={i} style={{ animationDelay: (3.24 + distance * .048) + "s" }} />)}</div>
            <div className="terminal">
                <div className="terminal-title">jingrui@jersey-city: ~</div>
                {lines.map(([command, answer, sprite], i) =>
                    <div className="command" key={command} style={{ "--start": i * .63 + .08 + "s", "--length": command.length }}>
                        <div><span>~ % </span><b>{command}</b></div>
                        {answer && <p>{sprite && <svg viewBox="0 0 14 14" fill="currentColor" fillRule="evenodd"><path d={sprites[sprite]} /></svg>}{answer}</p>}
                    </div>)}
            </div>
        </div>}
        <button className="replay" onClick={() => setPlaying(!playing)} title={label} aria-label={label}>
            {playing ? <><X size={15} />{t("Skip")}</> : <TerminalWindow size={21} />}
        </button>
    </div>;
}
