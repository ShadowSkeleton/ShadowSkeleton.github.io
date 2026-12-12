import { IconContext } from "@phosphor-icons/react";
import App from "./App";
import LanguageProvider from "./i18n/LanguageProvider";

export default function Portfolio() {
    return <IconContext.Provider value={{ weight: "regular", "aria-hidden": true }}>
        <LanguageProvider><App /></LanguageProvider>
    </IconContext.Provider>;
}
