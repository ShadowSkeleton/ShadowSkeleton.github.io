import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ isSsrBuild }) => ({
    plugins: [react()],
    base: "/",
    publicDir: isSsrBuild ? false : "public",
    ssr: { noExternal: ["@phosphor-icons/react", "react-icons"] },
}));
