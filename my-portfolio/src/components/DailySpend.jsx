import { useEffect, useRef, useState } from "react";
import { AppleLogo, GithubLogo, Pause, Play, Check, MagnifyingGlassPlus, Receipt, UsersThree, ChartLineUp } from "@phosphor-icons/react";
import { featuredProject as app } from "../data/profile.json";
import useLanguage from "../hooks/useLanguage";
import ImageViewer from "./ImageViewer";
import { Tags, Achievements } from "./Shared";

const screens = [
    ["scan", "Scanned receipt"], ["quick-add", "Quick Add"], ["split", "Split bill"],
    ["shares", "Individual shares"], ["insights", "Spending insights"], ["budget", "Budget"],
].map(([key, title]) => ({ src: "/media/dailyspend-screen-" + key + ".jpg", title }));
const tourIcons = [Receipt, UsersThree, ChartLineUp];

function Demo() {
    const { t } = useLanguage();
    const video = useRef(null);
    const [playing, setPlaying] = useState(false);
    const [failed, setFailed] = useState(false);
    const paused = useRef(false);

    useEffect(() => {
        const player = video.current;
        const motion = matchMedia("(prefers-reduced-motion: reduce)");
        let visible = false;
        const sync = () => {
            if (!visible || paused.current || document.hidden) player.pause();
            else if (!motion.matches) player.play().catch(() => setPlaying(false));
        };
        const preference = () => { if (motion.matches) player.pause(); else sync(); };
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
        }, { threshold: .15 });
        observer.observe(player);
        document.addEventListener("visibilitychange", sync);
        motion.addEventListener("change", preference);
        return () => {
            observer.disconnect();
            motion.removeEventListener("change", preference);
            document.removeEventListener("visibilitychange", sync);
            player.pause();
        };
    }, []);

    function togglePlayback() {
        const player = video.current;
        paused.current = !player.paused;
        if (paused.current) player.pause();
        else player.play().catch(() => setPlaying(false));
    }

    return <div className="demo">
        <div className="stage">
            <video ref={video} src={app.media.video} poster={app.media.poster} muted loop playsInline preload="none"
                aria-label={t("DailySpend 2.0 demo")}
                onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
                onError={() => setFailed(true)} />
            {!failed && <button className="icon-button playback" onClick={togglePlayback} aria-label={t(playing ? "Pause video" : "Play video")}>
                {playing ? <Pause weight="fill" /> : <Play weight="fill" />}
            </button>}
        </div>
    </div>;
}

function ScreenTour() {
    const { t } = useLanguage();
    const [step, setStep] = useState(0);
    const [selected, setSelected] = useState(null);
    return <div className="tour">
        <div className="tour-steps" role="group" aria-label={t("Explore DailySpend")}>
            {app.features.map(({ label, title, text }, i) => {
                const Icon = tourIcons[i];
                return <button key={label} aria-pressed={step === i} aria-controls="dailyspend-screens" onClick={() => setStep(i)}>
                    <Icon size={23} aria-hidden="true" />
                    <span className="tour-label">{t(label)}</span>
                    <span className="tour-copy"><strong>{t(title)}</strong><span>{t(text)}</span></span>
                </button>;
            })}
        </div>
        <p key={step} className="tour-note" aria-live="polite">{t(app.features[step].text)}</p>
        <div className="screen-pair" id="dailyspend-screens" aria-live="polite">
            {screens.slice(step * 2, step * 2 + 2).map(({ src, title }, i) =>
                <button key={src} aria-haspopup="dialog" onClick={() => setSelected(step * 2 + i)}
                    aria-label={t("Enlarge {photo}", { photo: t(title) })}>
                    <img src={src} alt="" width="283" height="619" loading="lazy" />
                    <span>{t(title)} <MagnifyingGlassPlus size={16} /></span>
                </button>)}
        </div>
        {selected !== null && <ImageViewer images={screens} initialIndex={selected} title="DailySpend 2.0" onClose={() => setSelected(null)} />}
    </div>;
}

export default function DailySpend() {
    const { t } = useLanguage();
    return <article className="feature">
        <div className="feature-copy">
            <div className="app-name">
                <img src="/media/dailyspend-app-icon.png" loading="lazy" alt="" width="64" height="64" />
                <div><h3>{app.name}</h3><span className="status"><i />{t(app.status)}</span></div>
            </div>
            <p className="app-tagline">{t(app.tagline)}</p>
            <p>{t(app.summary)}</p>
            <div className="actions">
                <a className="button primary" href={app.appStore}><AppleLogo weight="fill" size={19} />App Store</a>
                <a className="button secondary" href={app.github}><GithubLogo size={19} />GitHub</a>
            </div>
            <Tags items={app.tech} />
        </div>
        <Demo />
        <ScreenTour />
        <div className="engineering">
            <div>
                <h4>{t(app.ai.title)}</h4>
                <p>{t(app.ai.text)}</p>
                <ul className="privacy-points">{app.ai.points.map(point => <li key={point}><Check size={17} />{t(point)}</li>)}</ul>
            </div>
            <div>
                <h4>{t(app.role)}</h4>
                <p className="platforms">{app.platforms}</p>
                <Achievements items={app.details} />
            </div>
        </div>
    </article>;
}
