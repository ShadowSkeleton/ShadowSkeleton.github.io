import { useEffect, useState } from "react";
import useLanguage from "../hooks/useLanguage";

// A pixel skyline from the Jersey City side of the Hudson. Coordinates are in
// two-pixel units so the windows, ferry and skyline share the same grid.
const back = "M0 53V39h9v-6h13v9h6V28h7v-3h6v3h5v15h10V32h10v6h5V20h8v-3h4v3h4v23h6V31h18v7h15v-6h9v10h7V26h9v12h9v4h17v3h20v-7h7v2h7v5h14v-3h17v3h10v4h27v-3h13v2h9v-3h18v1h12v-4h16v2h28v-3h11v-4h12v4h14v-7h6v-4h9v11h8V25h10v7h8v-4h12v8h9V21h12v15h7V26h6v-3h3v3h5v9h6V18h10v12h4V20h11v17h6V25h7v3h6v6h6v-8h8v5h10v-8h10v3h4v10h11V24h9v-3h5v3h5v19h10V30h10v-3h9v10h11v-4h15v9h11V32h17v21Z";
const buildings = [
    [0,15,8],[16,12,15],[30,21,9],[54,9,18],[65,15,26],[82,14,10],[98,12,16],
    [111,5,12],[118,18,7],[138,17,11],[157,7,7],[167,20,5],[190,10,4],[202,21,6],
    [362,8,6],[372,13,8],[387,10,13],[399,21,6],[421,9,17],[432,13,10],
    [446,13,21],[461,7,15],[470,14,11],[486,9,24],[497,7,16],[506,11,21],
    [519,12,13],[533,8,27],[543,13,16],[558,11,11],[571,9,17],[582,12,10],
    [596,16,14],[614,11,12],[627,13,9],
];
function Block({ x, w, h }) {
    let windows = "";
    let lit = "";
    for (let col = 2; col < w - 1; col += 3) {
        for (let row = 3; row < h; row += 3) {
            if ((x * row + col * 7 + row) % 11 >= 6) continue;
            const pane = `M${col} ${row}h1v1h-1Z`;
            windows += pane;
            if ((x + row * 2 + col) % 7 === 0) lit += pane;
        }
    }
    return <g transform={`translate(${x} ${53-h})`}>
        <path d={`M0 0h${w}v${h}H0Z`} />
        <path opacity=".55" fill="var(--page)" d={windows} />
        {lit && <path className="city-lights" fill="#ffdb9d" d={lit} />}
    </g>;
}

// A double-ended ferry can depart from either end without turning the hull.
function Ferry() {
    return <g className="ferry" fill="var(--teal)">
        <g className="wake west">
            <path d="M278 58h21v1h-21zm-10 2h15v1h-15zm19 1h8v1h-8z" />
            <path opacity=".55" d="M259 59h6v1h-6zm13 3h6v1h-6zm26-2h12v1h-12z" />
        </g>
        <g className="wake east">
            <path d="M309 58h21v1h-21zm16 2h15v1h-15zm-12 1h8v1h-8z" />
            <path opacity=".55" d="M343 59h6v1h-6zm-13 3h6v1h-6zm-32-2h12v1h-12z" />
        </g>
        <g className="ferry-hull">
            <path fill="var(--page)" stroke="var(--page)" strokeWidth="2"
                d="M288 53h3v-6h7v-3h12v3h7v6h3l-4 4h-24z" />
            <path d="M287 53h34l-4 4h-26zm4-1v-5h26v5zm7-6v-3h12v3zm5-4v-4h1v4zm2 0v-2h2v2z" />
            <path fill="var(--page)" d="M293 48h3v2h-3zm5 0h3v2h-3zm5 0h2v2h-2zm4 0h3v2h-3zm5 0h3v2h-3zm-12-4h3v1h-3zm5 0h3v1h-3z" />
            <path fill="var(--page)" opacity=".65" d="M294 54h20v1h-20z" />
        </g>
        <path opacity=".28" d="M295 59h17v1h-17zm6 2h6v1h-6z" />
    </g>;
}

export default function Skyline() {
    const { t } = useLanguage();
    const [paused, setPaused] = useState(false);
    const [reduced, setReduced] = useState(false);
    useEffect(() => {
        const motion = matchMedia("(prefers-reduced-motion: reduce)");
        const change = () => setReduced(motion.matches);
        change();
        motion.addEventListener("change", change);
        return () => motion.removeEventListener("change", change);
    }, []);
    const label = t(paused ? "Resume ferry" : "Pause ferry");
    const Scene = reduced ? "div" : "button";
    const controls = reduced ? { "aria-hidden": true } : { "aria-label": label, title: label, onClick: () => setPaused(!paused) };
    return <Scene className="skyline" data-paused={paused} {...controls}>
        <svg aria-hidden="true" viewBox="0 0 640 64" fill="currentColor" shapeRendering="crispEdges">
            <path opacity=".24" d={back} />
            <g opacity=".62">
                <path d="M461 49V18h1v-5h2V9h2V1h1v8h2v4h2v5h1v31zM101 51V19h3v-4h7v4h3v32zM548 49V17h4v-5h4v5h4v32z" />
                <path fill="var(--page)" d="M464 18h1v16h-1zm4-2h1v18h-1zm84 3h1v16h-1z" />
            </g>
            <g opacity=".86">{buildings.map(([x,w,h]) => <Block key={x} x={x} w={w} h={h} />)}</g>
            <path d="M0 52h640v1H0z" />
            <path opacity=".4" d="M0 55h78v1H0zm96 0h19v1H96zm26 2h30v1h-30zm-78 2h45v1H44zm120-4h70v1h-70zm82 4h29v1h-29zm110-3h66v1h-66zm66 3h78v1h-78zm25-4h80v1h-80zm95 2h31v1h-31zm44-2h54v1h-54zM14 62h22v1H14zm458-1h11v1h-11zm24 2h15v1h-15zm61-3h44v1h-44z" />
            <g opacity=".9">
                <path d="M180 53h23v2h-23zm2 2h2v3h-2zm16 0h2v3h-2zm-1-6h2v4h-2zM505 53h23v2h-23zm3 2h2v3h-2zm16 0h2v3h-2zm-15-6h2v4h-2z" />
                <path fill="var(--teal)" d="M197 48h2v2h-2zm312 0h2v2h-2z" />
            </g>
            <Ferry />
            <path className="sky-clouds" opacity=".55" d="M154 17h5v-2h3v-2h9v2h4v2h7v1h-28zm198 6h5v-2h4v-2h6v2h5v2h4v1h-24zM567 9h4V7h7v2h4v1h-15z" />
            <path d="M225 30h2v1h2v-1h2v1h-2v1h-2v-1h-2zm9-4h2v1h2v-1h2v1h-2v1h-2v-1h-2zm160-11h2v1h2v-1h2v1h-2v1h-2v-1h-2z" />
        </svg>
    </Scene>;
}
