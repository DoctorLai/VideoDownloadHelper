/* jshint -W097 */
/* jshint -W117 */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { assert } = require("chai");
const { adsense } = require("../../docs/site.json");
const { adsenseTag, buildSite } = require("../scripts/build-site");

describe("tutorial site", function () {
    it("adds the AdSense tag only when it is enabled with a valid client ID", function () {
        const client = "ca-pub-1234567890123456";
        assert.include(adsenseTag({ enabled: true, client }), `adsbygoogle.js?client=${client}"`);
        assert.equal(adsenseTag({ enabled: false, client }), "");
        assert.throws(() => adsenseTag({ enabled: "false", client }), "adsense.enabled");
        assert.throws(() => adsenseTag({ enabled: true, client: "pub-123" }), "adsense.client");
    });

    it("publishes the page, its images and a sitemap of its canonical URL", function () {
        const outDir = fs.mkdtempSync(path.join(os.tmpdir(), "tutorial-site-"));
        try {
            buildSite(outDir);
            const page = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
            const sitemap = fs.readFileSync(path.join(outDir, "sitemap.xml"), "utf8");
            const [, canonical] = page.match(/<link\s+rel="canonical"\s+href="([^"]+)"/);
            const localFiles = [...page.matchAll(/(?:src|href)="(?!https:|#)([^"]+)"/g)].map((m) => m[1]);

            assert.equal(page.includes("adsbygoogle.js"), adsense.enabled);
            assert.equal(page.includes("Opt out of personalized ads"), adsense.enabled);
            assert.include(sitemap, `<loc>${canonical}</loc>`);
            assert.sameMembers(localFiles, ["icon.png", "popup.png"]);
            assert.includeMembers(fs.readdirSync(outDir), localFiles);
        } finally {
            fs.rmSync(outDir, { recursive: true, force: true });
        }
    });
});
