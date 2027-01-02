import * as path from "path";
import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import { pluginSvgr } from "@rsbuild/plugin-svgr";

const siteUrl = "https://andremp.com";
const title = "André Pacheco, senior front-end developer";
const description =
  "I lead a squad of 5 and build web and mobile apps with React and React Native.";

const commonMeta = {
  charset: { charset: "UTF-8" },
  "theme-color": "#0a192f",
  viewport: "width=device-width, initial-scale=1, viewport-fit=cover",
};

// What LinkedIn, WhatsApp and others show when the website is shared
const socialMeta = {
  "og:description": { content: description, property: "og:description" },
  "og:image": { content: `${siteUrl}/og.jpg`, property: "og:image" },
  "og:image:alt": {
    content: "Portrait of André Pacheco next to his role",
    property: "og:image:alt",
  },
  "og:image:height": { content: "630", property: "og:image:height" },
  "og:image:width": { content: "1200", property: "og:image:width" },
  "og:title": { content: title, property: "og:title" },
  "og:type": { content: "website", property: "og:type" },
  "og:url": { content: siteUrl, property: "og:url" },
  "twitter:card": "summary_large_image",
};

export default defineConfig({
  html: {
    favicon: "./src/assets/favicon.ico",
    meta: ({ entryName }) =>
      entryName === "404"
        ? { ...commonMeta, robots: "noindex" }
        : {
            ...commonMeta,
            ...socialMeta,
            description,
            keywords:
              "André Pacheco, Portfolio, Software Engineer, Web Developer, Frontend Developer, JavaScript, TypeScript, React.js, React Native, Next.js, HTML, CSS",
          },
    template: "./src/assets/index.html",
    title: ({ entryName }) =>
      entryName === "404" ? "Page not found - André Pacheco" : title,
  },
  performance: {
    /* bundleAnalyze: {
      analyzerMode: "static",
      reportFilename: "bundle-report.html",
    }, */
    prefetch: {
      type: "async-chunks",
    },
    preload: {
      include: (filename) => /(\.woff2?|photo.*\.webp)$/i.test(filename),
      type: "all-assets",
    },
    removeConsole: true,
  },
  plugins: [pluginReact(), pluginSvgr()],
  resolve: {
    alias: {
      "@assets": path.resolve(__dirname, "src/assets"),
    },
  },
  source: {
    entry: {
      // GitHub Pages serves 404.html when there is no page, and App picks it
      404: "./src/index.tsx",
      index: "./src/index.tsx",
    },
  },
});
