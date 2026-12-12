import useLanguage from "../hooks/useLanguage";
import useTheme from "../hooks/useTheme";

export default function ThemeToggle() {
    const { t } = useLanguage();
    const { theme, toggleTheme } = useTheme();
    const label = t(theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    return <button className="theme-toggle" onClick={toggleTheme} aria-label={label} title={label}>
        <svg className="sky" viewBox="0 0 76 36" aria-hidden="true" focusable="false">
            <g className="stars" fill="currentColor">
                <path d="M16 8l1 4 4 1-4 1-1 4-1-4-4-1 4-1zM34 16l.9 3.1L38 20l-3.1.9L34 24l-.9-3.1L30 20l3.1-.9z" />
                <circle cx="22" cy="25" r="1.2" /><circle cx="29" cy="8" r="1" /><circle cx="9" cy="21" r=".8" />
            </g>
            <g className="clouds" fill="white">
                <path d="M39 16h4v-3h4v-3h7v3h4v3h4v2H39z" />
                <path opacity=".76" d="M52 24h4v-2h3v-2h5v2h4v2h3v2H52z" />
            </g>
        </svg>
        <svg className="orb" viewBox="0 0 36 36" aria-hidden="true" focusable="false">
            <defs>
                <mask id="lunar-phase" maskUnits="userSpaceOnUse" x="0" y="0" width="36" height="36">
                    <rect width="36" height="36" fill="white" />
                    <circle className="eclipse" cx="25" cy="12" r="11.5" fill="black" />
                </mask>
            </defs>
            <circle className="sun-ring" cx="18" cy="18" r="15.5" />
            <circle cx="18" cy="18" r="12" mask="url(#lunar-phase)" />
        </svg>
    </button>;
}
