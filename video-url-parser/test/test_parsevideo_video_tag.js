/* jshint -W097 */
/* jshint -W117 */
"use strict";

const { assert } = require("chai");
const { ParseVideo } = require("../js/parsevideo");
const fs = require("fs");

describe("html <video src>", function () {
    const url = "https://example.com/example-video.html";
    it(url, function () {
        const html = fs.readFileSync("test/data/html-video-tag.html").toString();
        const video = new ParseVideo(url, html);
        const video_urls = video.Parse();
        assert.equal(
            video_urls,
            "https://ev-ph.ypncdn.com/videos/201807/10/173954251/480P_2000K_173954251.mp4?rate=141k&amp;burst=1400k&amp;validfrom=1543514700&amp;validto=1543529100&amp;hash=%2B3Po2O4r7uQZFHm7NCKaT1rMY5s%3D"
        );
    });
    it("stays within the tag when the page is on one line", function () {
        const html =
            '<video src="https://cdn.example.com/one.mp4"></video><video src="https://cdn.example.com/two.mp4"></video>' +
            '<script src="https://cdn.example.com/app.js"></script>';
        assert.deepEqual(ParseVideo.parse_video_tag_in_html(url, html), [
            "https://cdn.example.com/one.mp4",
            "https://cdn.example.com/two.mp4",
        ]);
    });
});
