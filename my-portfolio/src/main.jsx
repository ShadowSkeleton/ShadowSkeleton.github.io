import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import Portfolio from "./Portfolio";

const root = document.getElementById("root");
if (root.hasChildNodes()) hydrateRoot(root, <Portfolio />);
else createRoot(root).render(<Portfolio />);
