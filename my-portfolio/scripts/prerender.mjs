import { readFile, writeFile } from "node:fs/promises";
import { html, profile } from "../dist-ssr/prerender.js";

const entry = new URL("../dist/index.html", import.meta.url);
const page = await readFile(entry, "utf8");
const root = '<div id="root"></div>';
if (!page.includes(root) || !html.includes("<h1")) throw new Error("Missing portfolio markup");
const json = JSON.stringify(profile).replaceAll("<", "\\u003c");
await writeFile(entry, page
    .replace("</head>", () => `<script type="application/ld+json">${json}</script>\n  </head>`)
    .replace(root, () => `<div id="root">${html}</div>`));
