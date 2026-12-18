// @ts-check
import { defineConfig } from "astro/config";


import { template } from "./src/settings";

import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
    integrations: [sitemap()],
    vite: { plugins: [tailwindcss()] },
    site: template.website_url,
    base: template.base,
});
