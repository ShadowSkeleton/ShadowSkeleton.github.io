import { useState } from "react";
import useLanguage from "../hooks/useLanguage";
import { Camera, ArrowUpRight, Expand, Watch, Speaker, CircuitBoard } from "./Icons";
import { Heading } from "./Shared";
import ImageViewer from "./ImageViewer";

const brewMethods = {
    "Pour-over": ["grinder", "v60", "orea"],
    Espresso: ["grinder", "flair"],
};
const roasters = [
    { name: "SEY", href: "https://www.seycoffee.com/" },
    { name: "Onyx", href: "https://onyxcoffeelab.com/" },
    { name: "ilse", href: "https://ilsecoffee.com/" },
    { name: "Devoción", href: "https://www.devocion.com/" },
];
const games = ["Rainbow Six Siege", "Battlefield", "Overwatch", "Independent games"];
const technologyInterests = [
    { name: "Cameras", detail: "How much detail can I pull out of a skyline after dark?", icon: Camera },
    { name: "Wearables", detail: "How does a watch tell a badminton smash from a particularly enthusiastic wave?", icon: Watch },
    { name: "Audio", detail: "What can I hear on a new pair of speakers in a song I know by heart?", icon: Speaker },
    { name: "PC hardware", detail: "How cool can I get my PC without hearing the fans?", icon: CircuitBoard },
];
// Each viewBox centers one drawing in the transparent sheet on a shared baseline.
const gear = {
    grinder: { viewBox: "51 50 550 550", name: "LAGOM 01", maker: "OPTION-O", detail: "102 mm MIZEN blind burrs" },
    v60: { viewBox: "644 39 550 550", name: "V60 NEO", maker: "HARIO", detail: "Pour-over" },
    orea: { viewBox: "72 674 550 550", name: "O1 + SWITCH", maker: "OREA", detail: "Pour-over & immersion" },
    flair: { viewBox: "639 673 550 550", name: "Flair 58", maker: "FLAIR", detail: "Manual espresso" },
};

function GearSketch({ type }) {
    return <svg viewBox={gear[type].viewBox} width="154" height="154" overflow="hidden" aria-hidden="true">
        <image href="/media/coffee-gear.png" width="1254" height="1254" />
    </svg>;
}

const photos = [
    { name: "city-after-dark", title: "Lower Manhattan", alt: "The illuminated Manhattan skyline and One World Trade Center against a dark night sky", width: 720, height: 405 },
    { name: "shoreline", title: "Shoreline", alt: "A vertical black-and-white photograph of waves washing over a pebbled shore", width: 540, height: 720 },
    { name: "fireworks", title: "Fireworks", alt: "White and red fireworks against a black sky, with the original camera watermark below", width: 720, height: 540 },
    { name: "waterfront", title: "Waterfront", alt: "Blue clouds above a waterfront park and river, with the original camera watermark below", width: 720, height: 540 },
].map(photo => ({ ...photo, src: `/photos/${photo.name}.jpg`, preview: `/photos/${photo.name}-preview.jpg` }));

function CameraRoll() {
    const { t } = useLanguage();
    const [selected, setSelected] = useState(null);
    return <figure className="camera-roll">
        <div className="photo-gallery">
            {photos.map((photo, index) =>
                <button key={photo.name} className="photo-tile" onClick={() => setSelected(index)}
                    aria-haspopup="dialog" aria-label={t("View photo: {photo}", { photo: t(photo.title) })}>
                    <img src={photo.preview} width={photo.width} height={photo.height} alt={t(photo.alt)} loading="lazy" decoding="async" />
                    <span aria-hidden="true"><Expand size={18} /></span>
                </button>)}
        </div>
        <figcaption>
            <span>{t("The skyline from the top of the page, with a few more pixels.")}</span>
            <span>{t("Photography by Jingrui Feng")}</span>
        </figcaption>
        {selected !== null && <ImageViewer images={photos} initialIndex={selected} title="Photography by Jingrui Feng" onClose={() => setSelected(null)} />}
    </figure>;
}

function CoffeeCounter() {
    const { t } = useLanguage();
    const [brew, setBrew] = useState("Pour-over");
    return <article className="counter">
        <div>
            <h3>{t("On my coffee counter")}</h3>
            <p>{t("I occasionally spend longer dialing in a shot than drinking it.")}</p>
            <div className="brew-picker" role="group" aria-label={t("Explore my coffee interests")}>
                {Object.keys(brewMethods).map(method =>
                    <button key={method} aria-pressed={brew === method} onClick={() => setBrew(method)}>{t(method)}</button>)}
            </div>
            <div className="roaster-shelf">
                <h4>{t("Roasters I love")}</h4>
                {roasters.map(({ name, href }) => <a key={name} href={href}>{name}<ArrowUpRight size={13} /></a>)}
            </div>
            <a className="text-link coffee-link" href="https://www.linkedin.com/in/jingrui-feng/">{t("Let’s talk coffee")} <ArrowUpRight size={16} /></a>
        </div>
        <ul className="gear-list" aria-live="polite" aria-atomic="true">
            {brewMethods[brew].map(type => <li key={type}>
                <GearSketch type={type} />
                <span>{gear[type].maker}</span>
                <strong>{gear[type].name}</strong>
                <small>{t(gear[type].detail)}</small>
            </li>)}
        </ul>
    </article>;
}

export default function Hobbies() {
    const { t } = useLanguage();
    const [technology, setTechnology] = useState(0);
    return <section id="life" className="shell section">
        <div id="hobbies"><Heading title="Off the clock" number="07" /></div>
        <CameraRoll />
        <CoffeeCounter />
        <div className="pastime">
            <h3>{t("What I play")}</h3>
            <ul className="game-list">{games.map(game => <li key={game}>{t(game)}</li>)}</ul>
        </div>
        <div className="pastime">
            <h3>{t("Spec sheets I read for fun")}</h3>
            <div>
                <div className="technology-picker" role="group" aria-label={t("Technology I’m curious about")}>
                    {technologyInterests.map(({ name, icon }, index) => {
                        const Icon = icon;
                        return <button key={name} aria-pressed={technology === index}
                            aria-controls="technology-description" onClick={() => setTechnology(index)}>
                            <Icon size={18} aria-hidden="true" />{t(name)}
                        </button>;
                    })}
                </div>
                <div aria-live="polite"><p key={technology} id="technology-description">{t(technologyInterests[technology].detail)}</p></div>
            </div>
        </div>
    </section>;
}
