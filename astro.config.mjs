// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      title: "Charity",
      logo: {
        dark: "./src/assets/logo.png",
        light: "./src/assets/logo-light.png",
        alt: "Charity Logo",
        replacesTitle: true,
      },
      customCss: [
        "@fontsource/atkinson-hyperlegible",
        "@fontsource-variable/fira-code",
        "./src/styles/global.css",
      ],
      favicon: "/favicon.ico",
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/PlaceCharity",
        },
        {
          icon: "discord",
          label: "Discord",
          href: "https://discord.gg/anBdazHcrH",
        },
      ],
      sidebar: [
        {
          label: "Using Charity Framework",
          items: [{ label: "Installation", slug: "using/installation" }],
        },
      ],
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
