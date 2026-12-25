const fs = require("node:fs/promises");
const path = require("node:path");
const assert = require("node:assert/strict");
async function main() {
  const { chromium } = require(process.env.PLAYWRIGHT_PACKAGE || "playwright");
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.CHROMIUM_EXECUTABLE
      ? { executablePath: process.env.CHROMIUM_EXECUTABLE }
      : {}),
  });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1050 },
    acceptDownloads: true,
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const output =
    process.env.RESEARCH_SCREENSHOTS ||
    require("node:os").tmpdir() + "/invisible-canon-preview";
  await fs.mkdir(output, { recursive: true });
  try {
    await page.goto(
      process.env.RESEARCH_URL || "http://localhost:3099/research",
    );
    await page.getByRole("heading", { name: "The Invisible Canon." }).waitFor();
    const rows = page.locator('aside[aria-label="Artist directory"] button');
    assert.equal(await rows.count(), 13);
    await page.screenshot({
      path: path.join(output, "desktop.png"),
      fullPage: true,
    });
    await rows.filter({ hasText: "Brandi Kyle" }).click();
    assert.equal(
      await page
        .getByRole("heading", { name: "Brandi Kyle", exact: true })
        .count(),
      1,
    );
    const search = page.getByRole("textbox", {
      name: "Search artists, practices or galleries",
    });
    await search.fill("no-such-artist");
    await page.getByText("No profiles match these filters.").waitFor();
    assert.equal(await rows.count(), 0);
    await search.fill("Wilde Meyer");
    assert.equal(await rows.count(), 1);
    await page
      .getByRole("heading", { name: "Wilde Meyer Gallery", exact: true })
      .waitFor();
    assert.equal(
      await page
        .getByRole("link", { name: "Lawrence Lee · Wilde Meyer Gallery" })
        .getAttribute("target"),
      "_blank",
    );
    await search.fill("");
    await page
      .getByRole("button", { name: "Documented longevity", exact: true })
      .click();
    assert.ok((await rows.first().innerText()).includes("Lawrence W. Lee"));
    const year = page.getByRole("slider", { name: "Filter by event year" });
    await year.focus();
    await year.press("Home");
    assert.equal(await year.inputValue(), "1976");
    assert.equal(await rows.count(), 1);
    await year.press("End");
    assert.equal(await rows.count(), 13);
    await page
      .getByRole("button", { name: "Worth Revisiting", exact: true })
      .click();
    assert.equal(await rows.count(), 4);
    await rows.filter({ hasText: "Lawrence W. Lee" }).click();
    await page.getByText("First solo exhibition", { exact: true }).waitFor();
    await page.getByRole("link", { name: "Profile" }).click();
    await page.waitForURL("**/research/artists/lawrence-lee");
    await page
      .getByRole("heading", { name: "Lawrence W. Lee", exact: true })
      .waitFor();
    await page.goto(
      process.env.RESEARCH_URL || "http://localhost:3099/research",
    );
    await page
      .getByRole("button", { name: "Artist directory", exact: true })
      .click();
    await rows.filter({ hasText: "Bård Ionson" }).click();
    await page
      .getByRole("heading", { name: "HASH Gallery", exact: true })
      .waitFor();
    const downloadPromise = page.waitForEvent("download");
    await page
      .getByRole("button", { name: "Download Bård Ionson research dossier" })
      .click();
    const download = await downloadPromise;
    const dossier = JSON.parse(
      await fs.readFile(await download.path(), "utf8"),
    );
    assert.equal(dossier.artist.id, "bard-ionson");
    assert.ok(dossier.sources.length > 0);
    assert.equal(dossier.galleryRepresentations[0].scope, "selected-works");
    assert.equal(
      dossier.galleryRepresentations[0].workTitle,
      "Balloons In The Sky",
    );
    assert.ok(dossier.sources.some((source) => source.id === "hash-nfc"));
    await page
      .getByRole("button", { name: "Exhibition connections", exact: true })
      .click();
    assert.equal(
      await page
        .getByRole("button", { name: "Sofia Crespo", exact: true })
        .count(),
      0,
    );
    await page
      .getByRole("button", { name: "Mattia Cuttini", exact: true })
      .waitFor();
    await page
      .getByRole("checkbox", { name: "Include shared programmes" })
      .check();
    await page
      .getByRole("button", { name: "Sofia Crespo", exact: true })
      .waitFor();
    await page
      .locator('section[aria-label="Bård Ionson research dossier"]')
      .screenshot({ path: path.join(output, "connections.png") });
    await page
      .getByRole("button", { name: "Sofia Crespo", exact: true })
      .click();
    assert.equal(
      await page
        .getByRole("heading", { name: "Sofia Crespo", exact: true })
        .count(),
      1,
    );
    await page
      .getByRole("button", { name: "Method & sources", exact: true })
      .click();
    await page
      .getByRole("heading", { name: "Evidence before a score." })
      .waitFor();
    await page
      .getByText("Editorial research desk · source reading & review", {
        exact: true,
      })
      .click();
    await page
      .getByRole("textbox", { name: "Artist or subject" })
      .fill("Sample artist");
    await page
      .getByRole("textbox", { name: "Source URL" })
      .fill("https://example.org/research");
    await page
      .getByRole("textbox", { name: "Author (optional)", exact: true })
      .fill("Example writer");
    await page
      .getByRole("textbox", { name: "Author relationship" })
      .fill("curator");
    await page
      .getByRole("textbox", { name: "Source passage" })
      .fill(
        "In 2020 the sample artist exhibited paintings in a documented group exhibition.",
      );
    await page.getByLabel("Editor access token").fill("not-a-real-token");
    await page
      .getByRole("button", { name: "Prepare review draft", exact: true })
      .click();
    await page
      .getByRole("status")
      .filter({ hasText: "AI research is not connected yet." })
      .waitFor();
    const startUrl = "https://example.org/research";
    const childUrl = "https://example.org/exhibition";
    const unavailableUrl = "https://example.org/missing";
    const requests = [];
    let rejectModel = false;
    let throttleFirstReading = false;
    await page.route("**/api/research/draft", async (route) => {
      const { sourceUrl, mode, sourceText } = route.request().postDataJSON();
      requests.push([mode, sourceUrl]);
      assert.ok(!sourceText);
      if (mode === "discover") {
        await route.fulfill({
          json: {
            source: { url: startUrl, title: "Research index" },
            links: [
              { url: childUrl, label: "Exhibition" },
              { url: unavailableUrl, label: "Missing source" },
            ],
            linksTruncated: false,
          },
        });
      } else if (throttleFirstReading && sourceUrl === startUrl) {
        throttleFirstReading = false;
        await route.fulfill({
          status: 429,
          headers: { "Retry-After": "1" },
          json: {
            error: "OpenAI is limiting model requests.",
            stopResearch: true,
          },
        });
      } else if (rejectModel) {
        await route.fulfill({
          status: 502,
          json: {
            error: "OpenAI reported insufficient API credits or quota.",
            stopResearch: true,
          },
        });
      } else if (sourceUrl === unavailableUrl) {
        await route.fulfill({
          status: 422,
          json: { error: "Source unavailable." },
        });
      } else {
        await route.fulfill({
          json: {
            subject: "Artists and works named in the source",
            source: {
              url: sourceUrl,
              title:
                sourceUrl === startUrl ? "Research index" : "Exhibition roster",
            },
            model: "test-model",
            warning: "Unpublished AI proposal.",
            links: [],
            claims:
              sourceUrl === startUrl
                ? []
                : [
                    {
                      kind: "exhibition",
                      year: 2020,
                      summary: "The artist exhibited in 2020.",
                      evidence:
                        "In 2020 the artist exhibited a series of paintings.",
                      scope: "artist",
                    },
                  ],
          },
        });
      }
    });
    for (const name of [
      "Artist or subject",
      "Author (optional)",
      "Author relationship",
      "Source passage",
    ]) {
      await page.getByRole("textbox", { name }).fill("");
    }
    await page
      .getByRole("button", { name: "Research page and linked sources" })
      .click();
    await page.getByText("3 of 3 sources processed").waitFor();
    assert.deepEqual(requests, [
      ["discover", startUrl],
      ["linked", startUrl],
      ["linked", childUrl],
      ["linked", unavailableUrl],
    ]);
    await page
      .getByRole("combobox", { name: "Sources read" })
      .selectOption(childUrl);
    await page
      .getByText("In 2020 the artist exhibited a series of paintings.")
      .waitFor();
    await page.getByText("Sources that could not be read").click();
    await page.getByRole("link", { name: "Missing source" }).waitFor();
    await page
      .getByRole("button", { name: "Download all research findings" })
      .waitFor();
    rejectModel = true;
    requests.length = 0;
    await page
      .getByRole("button", { name: "Research page and linked sources" })
      .click();
    await page
      .getByRole("status")
      .filter({
        hasText:
          "Research stopped. OpenAI reported insufficient API credits or quota.",
      })
      .waitFor();
    await page.getByText("3 remaining").waitFor();
    assert.deepEqual(requests, [
      ["discover", startUrl],
      ["linked", startUrl],
    ]);
    rejectModel = false;
    throttleFirstReading = true;
    requests.length = 0;
    await page
      .getByRole("button", { name: "Research page and linked sources" })
      .click();
    await page
      .getByRole("status")
      .filter({ hasText: "Retrying the current source in 1 seconds" })
      .waitFor();
    assert.deepEqual(requests, [
      ["discover", startUrl],
      ["linked", startUrl],
    ]);
    await page.getByText("3 of 3 sources processed").waitFor();
    assert.equal(
      requests.filter(([mode, url]) => mode === "linked" && url === startUrl)
        .length,
      2,
    );
    await page.unroute("**/api/research/draft");
    await page.goto(
      process.env.RESEARCH_URL || "http://localhost:3099/research",
    );
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("heading", { name: "The Invisible Canon." }).waitFor();
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      "Mobile page overflows horizontally",
    );
    await page.screenshot({
      path: path.join(output, "mobile.png"),
      fullPage: true,
    });
    const selects = page.getByRole("combobox", { name: "Medium" });
    await selects.selectOption("Glitch");
    assert.equal(await rows.count(), 1);
    assert.ok((await rows.first().innerText()).includes("XCOPY"));
    assert.deepEqual(errors, []);
    console.log(
      "Passed: directory, artist selection, empty state, longevity order, event-year filtering, JSON export, exhibition/programme distinctions, connection navigation, methodology, protected service message, automatic link research, and mobile layout.",
    );
    console.log("Screenshots:", output);
  } finally {
    await browser.close();
  }
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
