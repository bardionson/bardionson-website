/** Verify the rendered archive against the saved WordPress migration source.
 * Start the website, then run: node scripts/verify-exhibition-migration.mjs [base-url]
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import * as cheerio from "cheerio";

const base = (process.argv[2] || "http://127.0.0.1:3190").replace(/\/$/, "");
const source = JSON.parse(fs.readFileSync("scripts/debug-exhibitions.json", "utf8"));
const blobMap = JSON.parse(fs.readFileSync("src/data/blob-url-map.json", "utf8"));
const repairs = JSON.parse(fs.readFileSync("src/data/exhibition-image-repairs.json", "utf8"));
const merged = {
    "Exhibition 2024 95": ["Vienna Contemporary Art Fair 2022", "exhibition-2024-95", "vienna-contemporary-art-fair-2022"],
    "Exhibition 2024 103": ["Next World Forum 2022", "exhibition-2024-103", "next-world-forum-2022"],
};
const response = await fetch(`${base}/exhibitions`);
assert.equal(response.status, 200);
const $ = cheerio.load(await response.text());
const visible = $("main").text();
const leaked = visible.match(/!\[[^\]]*\]\(|\]\(https?:\/\/|(?:^|\n)#{1,6}\s|\*\*/);
assert.ok(!leaked, `Markdown syntax leaked into the visible archive near ${leaked ? visible.slice(Math.max(0, leaked.index - 60), leaked.index + 120) : ""}`);
// Check the published timeline order, including the formerly duplicated prize entries.
const headings = $("main h2").map((i, element) => $(element).text().trim()).get();
for (const year of [2023, 2025]) {
    assert.equal(headings.filter(title => /(?:NFT Art Prize|Digital Art Prize)/.test(title) && title.includes(String(year))).length, 1, `Expected one prize entry for ${year}`);
}
const chronological = [
    "Arab Bank Switzerland Digital Art Prize 2025",
    "REIMAGINE TOMORROW — AI Biennale",
    "Painting With Fire: A History in GANs",
    "Alphabets Alive!",
    "For The Culture",
    "NFT Art Prize 2023",
    "McDo Meme",
    "The NFTs are invading Beaubourg",
    "100% created by artificial intelligence – or not",
];
for (let index = 1; index < chronological.length; index++) {
    const previous = headings.indexOf(chronological[index - 1]);
    const current = headings.indexOf(chronological[index]);
    assert.ok(previous >= 0 && current > previous, `${chronological[index]} is out of chronological order`);
}
const images = new Set();
let videos = 0;
for (const record of source) {
    const title = merged[record.title]?.[0] || record.title;
    const article = $("main article").filter((i, element) => $(element).find("header h2").first().text().trim() === title);
    assert.equal(article.length, 1, `Expected one migrated section for ${title}`);
    const original = cheerio.load(record.htmlContent);
    original("img").each((i, element) => {
        const image = original(element);
        const sourceUrl = image.attr("data-orig-file") || image.attr("data-large-file") || image.attr("src");
        const filename = path.basename(new URL(sourceUrl).pathname).replace(/%[0-9A-Fa-f]{2}/g, "").replace(/[^a-zA-Z0-9.-]/g, "_");
        const expected = repairs[sourceUrl] || blobMap[filename] || blobMap[`/images/exhibitions/${filename}`];
        assert.ok(expected, `No image mapping for ${sourceUrl}`);
        assert.ok(article.find("img").toArray().some(img => $(img).attr("src") === expected), `Missing original image in ${title}: ${sourceUrl}`);
        images.add(expected);
    });
    original("iframe").each((i, element) => {
        const expected = original(element).attr("src");
        assert.ok(article.find("iframe").toArray().some(frame => $(frame).attr("src") === expected), `Missing original video in ${title}`);
        videos++;
    });
}
// Verify the linked exhibition pages contain the same restored media as the list.
const details = new Map();
for (const article of $("main article").toArray()) {
    const title = $(article).find("header h2").first().text().trim();
    const href = $(article).find("a").filter((i, a) => $(a).text() === "Exhibition details").attr("href");
    assert.ok(href, `Missing detail link for ${title}`);
    details.set(title, href);
}
const entries = [...details];
for (let offset = 0; offset < entries.length; offset += 6) {
    await Promise.all(entries.slice(offset, offset + 6).map(async ([title, href]) => {
        const detail = await fetch(`${base}${href}`);
        assert.equal(detail.status, 200, `Broken detail page for ${title}`);
        const page = cheerio.load(await detail.text());
        const detailImages = page("article img").map((i, image) => page(image).attr("src")).get();
        const detailVideos = page("article iframe").map((i, frame) => page(frame).attr("src")).get();
        const original = $("main article").filter((i, article) => $(article).find("header h2").first().text().trim() === title);
        original.find("img").each((i, image) => assert.ok(detailImages.includes($(image).attr("src")), `Photo missing from detail page for ${title}`));
        original.find("iframe").each((i, frame) => assert.ok(detailVideos.includes($(frame).attr("src")), `Video missing from detail page for ${title}`));
        assert.doesNotMatch(page("article").text(), /!\[[^\]]*\]\(|\]\(https?:\/\/|\*\*/, `Markdown visible on detail page for ${title}`);
    }));
}
for (const [, oldSlug, targetSlug] of Object.values(merged)) {
    const result = await fetch(`${base}/exhibitions/${oldSlug}`, { redirect: "manual" });
    assert.equal(result.status, 308);
    assert.equal(new URL(result.headers.get("location"), base).pathname, `/exhibitions/${targetSlug}`);
}
console.log(`Verified ${source.length} original WordPress sections, ${images.size} distinct images, ${videos} videos, ${details.size} linked pages, and both migrated redirects.`);
