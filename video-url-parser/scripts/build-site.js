#!/usr/bin/env node
"use strict";

/*
 * Builds the tutorial site that CI deploys to GitHub Pages.
 *
 * Copies `docs/` to `dist/site/` at the repository root, and replaces the ADSENSE
 * comment in the page with the tag configured in `docs/site.json`. The page's ad
 * notice is removed while ads are off. Run it via `npm run build:site`.
 */

const fs = require("fs");
const path = require("path");

const repoRoot = path.resolve(__dirname, "..", "..");
const docsDir = path.join(repoRoot, "docs");

function adsenseTag({ enabled, client }) {
    if (typeof enabled !== "boolean") {
        throw new TypeError("docs/site.json: adsense.enabled must be true or false.");
    }
    if (!enabled) {
        return "";
    }
    if (!/^ca-pub-\d{16}$/.test(client)) {
        throw new TypeError("docs/site.json: adsense.client must be ca-pub- followed by 16 digits.");
    }
    return `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}" crossorigin="anonymous"></script>`;
}

function buildSite(outDir) {
    const { adsense } = JSON.parse(fs.readFileSync(path.join(docsDir, "site.json"), "utf8"));
    let page = fs.readFileSync(path.join(docsDir, "index.html"), "utf8");
    page = page.replace("<!-- ADSENSE -->", adsenseTag(adsense));
    if (!adsense.enabled) {
        page = page.replace(/\s*<!-- AD NOTICE -->[\s\S]*<!-- \/AD NOTICE -->/, "");
    }

    fs.rmSync(outDir, { recursive: true, force: true });
    fs.cpSync(docsDir, outDir, { recursive: true, filter: (file) => path.basename(file) !== "site.json" });
    fs.copyFileSync(path.join(repoRoot, "icon.png"), path.join(outDir, "icon.png"));
    fs.writeFileSync(path.join(outDir, "index.html"), page);
}

if (require.main === module) {
    const outDir = path.join(repoRoot, "dist", "site");
    buildSite(outDir);
    console.log(`Created ${path.relative(repoRoot, outDir)}`);
}

module.exports = { adsenseTag, buildSite };
