const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
function load(relative, imports = {}) {
  const filename = path.join(process.cwd(), relative);
  const compiled = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  }).outputText;
  const child = new Module(filename, module);
  child.filename = filename;
  child.paths = module.paths;
  child.require = (name) =>
    imports[name] ?? Module.prototype.require.call(child, name);
  child._compile(compiled, filename);
  return child.exports;
}
async function main() {
  const data = load("src/lib/research/data.ts");
  assert.equal(
    new Set(data.artists.map((item) => item.id)).size,
    data.artists.length,
  );
  assert.equal(
    new Set(data.sources.map((item) => item.id)).size,
    data.sources.length,
  );
  for (const source of data.sources)
    assert.equal(new URL(source.url).protocol, "https:");
  for (const artist of data.artists) {
    const records = data.artistEvents(artist.id);
    assert.equal(
      new Set(records.map((record) => record.id)).size,
      records.length,
    );
    for (const record of records) {
      assert.equal(record.artistId, artist.id);
      assert.ok(record.year <= 2026);
      for (const id of record.sourceIds)
        assert.ok(data.sources.some((source) => source.id === id));
    }
  }
  for (const record of data.galleryRepresentations) {
    assert.ok(data.artists.some((artist) => artist.id === record.artistId));
    assert.ok(record.sourceIds.length);
    for (const id of record.sourceIds)
      assert.ok(data.sources.some((source) => source.id === id));
  }
  assert.equal(data.artistGalleryRepresentations("lawrence-lee").length, 3);
  assert.deepEqual(data.artistGalleryRepresentations("sofia-crespo"), []);
  assert.deepEqual(
    data
      .selectArtists("represented", "", "All", 2026)
      .map((artist) => artist.id),
    ["bard-ionson", "lawrence-lee", "robbie-barrat"],
  );
  assert.deepEqual(
    data
      .selectArtists("directory", "wilde meyer", "All", 2026)
      .map((artist) => artist.id),
    ["lawrence-lee"],
  );
  for (const show of data.exhibitions) {
    for (const id of show.artistIds)
      assert.ok(data.artists.some((artist) => artist.id === id));
    for (const id of [show.sourceId, ...(show.supportingSourceIds ?? [])])
      assert.ok(data.sources.some((source) => source.id === id));
  }
  assert.deepEqual(
    data.connections("bard-ionson", 2019).map((item) => item.artist.id),
    ["mattia-cuttini"],
  );
  assert.ok(
    !data
      .connections("bard-ionson", 2020)
      .some((item) => item.artist.id === "sofia-crespo"),
  );
  assert.ok(
    data
      .connections("bard-ionson", 2020, true)
      .some((item) => item.artist.id === "sofia-crespo"),
  );
  assert.ok(
    data
      .connections("bard-ionson", 2026)
      .some(
        (item) =>
          item.artist.id === "robbie-barrat" &&
          item.shared.some((show) => show.id === "spiral-fondazione-aversano"),
      ),
  );
  assert.equal(data.artistStats("xcopy", 2026).last, 2026);
  assert.equal(data.artistStats("xcopy", 2019).last, 2010);
  assert.equal(data.artistStats("yura-miron").practiceYears.length, 0);
  assert.equal(
    data.selectArtists("longevity", "", "All", 2026)[0].id,
    "lawrence-lee",
  );
  assert.equal(
    data.selectArtists("directory", "no-such-artist", "All", 2026).length,
    0,
  );
  assert.deepEqual(
    data
      .selectArtists("worth-revisiting", "", "All", 2026)
      .map((artist) => artist.id)
      .sort(),
    [
      "brandi-kyle",
      "cullen-miller",
      "gabriel-dunne",
      "lawrence-lee",
      "marko-zubak",
      "moxarra-gonzalez",
      "nissla",
      "oficinas-tk",
    ],
  );
  assert.equal(
    data.selectArtists("directory", "placeofmany", "All", 2026)[0].id,
    "brandi-kyle",
  );
  assert.equal(data.FIRST_RECORDED_YEAR, 1976);
  assert.ok(
    data
      .connections("nissla", 2021)
      .some((item) => item.artist.id === "gisel-florez"),
  );
  assert.equal(data.artists.length, 24);
  assert.ok(data.artistStats("max-dovey", 2026).first === 2017);
  assert.ok(
    data
      .connections("gabriel-dunne", 2026)
      .some((item) => item.artist.id === "cullen-miller"),
  );
  assert.ok(
    data
      .connections("vanesa-stati", 2026, true)
      .some((item) => item.artist.id === "serste"),
  );
  for (const artist of data.artists) {
    for (const reading of data.artistCuratorialReadings(artist.id)) {
      for (const sourceId of reading.sourceIds)
        assert.ok(data.sources.some((source) => source.id === sourceId));
    }
  }
  for (const artist of data.artists) {
    for (const sourceId of artist.feature?.sourceIds ?? []) {
      assert.ok(data.sources.some((source) => source.id === sourceId));
    }
  }
  const selected = data
    .selectArtists("institutional", "", "All", 2026)
    .map((item) => item.id);
  assert.ok(selected.includes("bard-ionson") && selected.includes("xcopy"));
  assert.ok(!selected.includes("robbie-barrat"));
  const publicSource = load("src/lib/research/public-source.ts");
  const rootUrl = "https://example.org/index";
  const childUrl = "https://example.org/exhibition";
  const sourceText =
    "In 2020 Sample Artist exhibited paintings in the public gallery.";
  const pages = new Map([
    [
      rootUrl,
      publicSource.parseSource(
        '<title>Exhibition archive</title><nav><a href="/navigation">Navigation</a></nav><main><p>Read this archive of recent gallery exhibitions.</p><a href="/exhibition#roster">Gallery roster</a><a href="/exhibition">Duplicate</a><a href="#top">Top</a><a href="http://127.0.0.1/path">Local</a><a href="javascript:void(0)">Script</a></main>',
        "text/html",
        new URL(rootUrl),
      ),
    ],
    [
      childUrl,
      publicSource.parseSource(sourceText, "text/plain", new URL(childUrl)),
    ],
  ]);
  assert.deepEqual(pages.get(rootUrl).links, [
    { url: childUrl, label: "Gallery roster" },
  ]);
  assert.ok(!pages.get(rootUrl).text.includes("Navigation"));
  await assert.rejects(
    publicSource.readPublicSource("http://127.0.0.1/path"),
    /public HTTP/,
  );
  const createEngine = () =>
    load("src/lib/research/engine.ts", {
      "@/lib/research/public-source": publicSource,
    });
  const createRoute = () =>
    load("src/app/api/research/draft/route.ts", {
      "@/lib/research/engine": createEngine(),
      "@/lib/research/public-source": {
        ...publicSource,
        readPublicSource: async (url) => {
          if (!pages.has(url)) throw new Error("Source unavailable.");
          return pages.get(url);
        },
      },
    });
  const route = createRoute();
  const { NextRequest } = require("next/server");
  const previous = {};
  for (const name of [
    "RESEARCH_ADMIN_TOKEN",
    "RESEARCH_PROVIDER",
    "RESEARCH_GOOGLE_API_KEY",
    "GOOGLE_API_KEY",
    "GEMINI_API_KEY",
    "RESEARCH_OPENAI_API_KEY",
    "RESEARCH_OPENROUTER_API_KEY",
    "RESEARCH_MODEL",
  ]) {
    previous[name] = process.env[name];
    delete process.env[name];
  }
  const oldFetch = global.fetch;
  const token = "test-editor-token";
  const request = (body = {}, auth = token) =>
    new NextRequest("http://localhost/api/research/draft", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${auth}`,
      },
      body: JSON.stringify(body),
    });
  try {
    assert.equal((await route.POST(request())).status, 503);
    process.env.RESEARCH_ADMIN_TOKEN = token;
    process.env.RESEARCH_OPENROUTER_API_KEY = "dummy-never-sent";
    process.env.RESEARCH_MODEL = "provider/model";
    assert.equal((await route.POST(request({}, "wrong"))).status, 401);
    assert.equal((await route.POST(request({}))).status, 400);
    const body = {
      subject: "Sample Artist",
      sourceUrl: "https://example.org/source",
      author: "Sample Critic",
      relationship: "curator",
      sourceText:
        "In 2020 Sample Artist exhibited a series of paintings in a curated group exhibition.",
    };
    const claim = {
      kind: "exhibition",
      year: 2020,
      summary: "The source reports a group exhibition in 2020.",
      evidence: body.sourceText,
      scope: "artist",
    };
    process.env.RESEARCH_PROVIDER = "openai";
    process.env.RESEARCH_MODEL = "gpt-6-sol";
    assert.equal((await route.POST(request(body))).status, 503);
    process.env.RESEARCH_OPENAI_API_KEY = "direct-test-key";
    let directCalls = 0;
    global.fetch = async (url, options) => {
      directCalls++;
      assert.equal(url, "https://api.openai.com/v1/chat/completions");
      assert.equal(options.headers.Authorization, "Bearer direct-test-key");
      assert.equal(options.headers["HTTP-Referer"], undefined);
      const sent = JSON.parse(options.body);
      assert.equal(sent.model, "gpt-6-sol");
      assert.equal(sent.store, false);
      assert.equal(sent.max_completion_tokens, 4096);
      assert.equal(sent.provider, undefined);
      assert.equal(sent.temperature, undefined);
      assert.equal(sent.response_format.json_schema.strict, true);
      return Response.json({
        model: "gpt-6-sol",
        choices: [
          {
            message: {
              content: JSON.stringify({
                subject: body.subject,
                claims: [claim],
              }),
            },
          },
        ],
      });
    };
    assert.equal((await route.POST(request(body, "wrong"))).status, 401);
    const direct = await route.POST(request(body));
    assert.equal(direct.status, 200);
    assert.ok(!JSON.stringify(await direct.json()).includes("direct-test-key"));
    assert.equal(directCalls, 1);
    delete process.env.RESEARCH_PROVIDER;
    process.env.RESEARCH_MODEL = "provider/model";
    let calls = 0;
    global.fetch = async (url, options) => {
      calls++;
      assert.equal(url, "https://openrouter.ai/api/v1/chat/completions");
      const sent = JSON.parse(options.body);
      assert.equal(sent.provider.require_parameters, true);
      return Response.json({
        model: "provider/model",
        choices: [
          {
            message: {
              content: JSON.stringify({
                subject: body.subject,
                claims: [claim],
              }),
            },
          },
        ],
      });
    };
    const valid = await route.POST(request(body));
    assert.equal(valid.status, 200);
    const draft = await valid.json();
    assert.ok(draft.warning.includes("Unpublished"));
    assert.ok(!JSON.stringify(draft).includes(token));
    assert.ok(!JSON.stringify(draft).includes("dummy-never-sent"));
    claim.evidence = "A fabricated passage absent from the source text.";
    assert.equal((await route.POST(request(body))).status, 502);
    claim.evidence = body.sourceText;
    for (let i = 0; i < 2; i++)
      assert.equal((await route.POST(request(body))).status, 200);
    assert.equal((await route.POST(request(body))).status, 429);
    assert.equal(calls, 4);

    const linkedRoute = createRoute();
    const discovery = await linkedRoute.POST(
      request({ mode: "discover", sourceUrl: rootUrl }),
    );
    assert.equal(discovery.status, 200);
    assert.deepEqual((await discovery.json()).links, [
      { url: childUrl, label: "Gallery roster" },
    ]);
    assert.equal(calls, 4);
    global.fetch = async (_url, options) => {
      calls++;
      const sent = JSON.parse(JSON.parse(options.body).messages[1].content);
      assert.equal(sent.sourceText, sourceText);
      assert.equal(sent.sourceUrl, childUrl);
      return Response.json({
        choices: [
          {
            message: {
              content: JSON.stringify({
                subject: sent.subject,
                claims: [{ ...claim, evidence: sourceText }],
              }),
            },
          },
        ],
      });
    };
    const linked = await linkedRoute.POST(
      request({ mode: "linked", sourceUrl: childUrl }),
    );
    assert.equal(linked.status, 200);
    const linkedDraft = await linked.json();
    assert.equal(linkedDraft.source.url, childUrl);
    assert.equal(linkedDraft.claims[0].evidence, sourceText);
    assert.equal(
      (
        await linkedRoute.POST(
          request({ mode: "linked", sourceUrl: "https://example.org/missing" }),
        )
      ).status,
      422,
    );
    assert.equal(calls, 5);

    process.env.RESEARCH_PROVIDER = "openai";
    process.env.RESEARCH_MODEL = "gpt-6-sol";
    const logged = [];
    const logError = console.error;
    console.error = (...args) => logged.push(args);
    try {
      const providerRoute = createRoute();
      const read = () => providerRoute.POST(request(body));
      global.fetch = async () =>
        Response.json(
          { error: { code: "rate_limit_exceeded" } },
          {
            status: 429,
            headers: { "retry-after-ms": "5500", "Retry-After": "120" },
          },
        );
      const temporary = await read();
      assert.equal(temporary.status, 429);
      assert.equal(temporary.headers.get("Retry-After"), "6");
      global.fetch = async () =>
        Response.json(
          {
            error: {
              code: "project_spend_limit_exceeded",
              message: "private upstream details",
            },
          },
          { status: 429, headers: { "Retry-After": "10" } },
        );
      const quota = await read();
      assert.equal(quota.status, 502);
      assert.equal(quota.headers.get("Retry-After"), null);
      const quotaBody = await quota.json();
      assert.match(quotaBody.error, /API project reached its spending limit/);
      assert.ok(quotaBody.stopResearch);
      assert.ok(
        !JSON.stringify([quotaBody, logged]).includes(
          "private upstream details",
        ),
      );
      global.fetch = async () =>
        Response.json(
          { error: { code: "rate_limit_exceeded" } },
          {
            status: 429,
            headers: { "x-should-retry": "false", "Retry-After": "1" },
          },
        );
      const doNotRetry = await read();
      assert.equal(doNotRetry.status, 502);
      assert.equal(doNotRetry.headers.get("Retry-After"), null);
    } finally {
      console.error = logError;
    }

    // Direct Google Gemini provider tests (isolated route instance).
    const googleRoute = createRoute();
    delete process.env.RESEARCH_MODEL;
    delete process.env.RESEARCH_OPENROUTER_API_KEY;
    delete process.env.RESEARCH_OPENAI_API_KEY;
    process.env.RESEARCH_PROVIDER = "google";
    assert.equal((await googleRoute.POST(request(body))).status, 503);

    process.env.GOOGLE_API_KEY = "google-test-key";
    let googleCalls = 0;
    global.fetch = async (url, options) => {
      googleCalls++;
      assert.equal(
        url,
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      );
      assert.ok(!String(url).includes("google-test-key"));
      assert.equal(options.headers["x-goog-api-key"], "google-test-key");
      assert.equal(options.headers.Authorization, undefined);
      const sent = JSON.parse(options.body);
      assert.ok(sent.systemInstruction?.parts?.[0]?.text);
      assert.equal(sent.contents?.[0]?.role, "user");
      assert.equal(sent.generationConfig.responseMimeType, "application/json");
      assert.equal(sent.generationConfig.responseSchema.type, "OBJECT");
      assert.equal(sent.generationConfig.responseSchema.properties.claims.type, "ARRAY");
      assert.equal(sent.generationConfig.maxOutputTokens, 8192);
      assert.equal(sent.generationConfig.thinkingConfig.thinkingBudget, 512);
      const statusCheck = createEngine().resolveResearchConfig().status;
      assert.equal(statusCheck.configured, true);
      assert.equal(statusCheck.provider, "google");
      assert.equal(statusCheck.model, "gemini-2.5-flash");
      assert.ok(!JSON.stringify(statusCheck).includes("google-test-key"));
      assert.ok(!JSON.stringify(statusCheck).includes(token));
      return Response.json({
        modelVersion: "gemini-2.5-flash-preview",
        candidates: [
          {
            content: {
              parts: [
                { thought: true, text: "internal reasoning not json" },
                {
                  text: JSON.stringify({
                    subject: body.subject,
                    claims: [claim],
                  }),
                },
              ],
            },
          },
        ],
      });
    };
    const googleRes = await googleRoute.POST(request(body));
    assert.equal(googleRes.status, 200);
    const googleBody = await googleRes.json();
    assert.equal(googleBody.model, "gemini-2.5-flash-preview");
    assert.equal(googleBody.claims[0].evidence, body.sourceText);
    assert.ok(!JSON.stringify(googleBody).includes("google-test-key"));
    assert.equal(googleCalls, 1);

    // Auto-select Google when RESEARCH_PROVIDER is unset and only GOOGLE_API_KEY is present.
    delete process.env.RESEARCH_PROVIDER;
    const autoGoogleRes = await googleRoute.POST(request(body));
    assert.equal(autoGoogleRes.status, 200);
    assert.equal(googleCalls, 2);

    // Keep defaulting to OpenRouter when RESEARCH_PROVIDER is unset and OpenRouter key is set.
    process.env.RESEARCH_OPENROUTER_API_KEY = "dummy-openrouter";
    process.env.RESEARCH_MODEL = "provider/model";
    let autoOrCalls = 0;
    global.fetch = async (url) => {
      autoOrCalls++;
      assert.equal(url, "https://openrouter.ai/api/v1/chat/completions");
      return Response.json({
        model: "provider/model",
        choices: [
          {
            message: {
              content: JSON.stringify({
                subject: body.subject,
                claims: [claim],
              }),
            },
          },
        ],
      });
    };
    const autoOrRes = await googleRoute.POST(request(body));
    assert.equal(autoOrRes.status, 200);
    assert.equal(autoOrCalls, 1);

    // Google error handling: UNAVAILABLE -> 429 retryable; PERMISSION_DENIED -> 502 stopResearch.
    process.env.RESEARCH_PROVIDER = "google";
    delete process.env.RESEARCH_MODEL;
    const googleLogged = [];
    const savedLogError = console.error;
    console.error = (...args) => googleLogged.push(args);
    try {
      global.fetch = async () =>
        Response.json(
          {
            error: {
              code: 503,
              status: "UNAVAILABLE",
              message: "private google details",
            },
          },
          { status: 503, headers: { "Retry-After": "4" } },
        );
      const unavailableRes = await googleRoute.POST(request(body));
      assert.equal(unavailableRes.status, 429);
      assert.equal(unavailableRes.headers.get("Retry-After"), "4");
      const unavailableBody = await unavailableRes.json();
      assert.ok(
        !JSON.stringify([unavailableBody, googleLogged]).includes(
          "private google details",
        ),
      );

      global.fetch = async () =>
        Response.json(
          {
            error: {
              code: 403,
              status: "PERMISSION_DENIED",
              message: "private permission details",
            },
          },
          { status: 403 },
        );
      const deniedRes = await googleRoute.POST(request(body));
      assert.equal(deniedRes.status, 502);
      const deniedBody = await deniedRes.json();
      assert.ok(deniedBody.stopResearch);
      assert.match(deniedBody.error, /Google Gemini rejected the research API key/);
      assert.ok(
        !JSON.stringify([deniedBody, googleLogged]).includes(
          "private permission details",
        ),
      );
    } finally {
      console.error = savedLogError;
    }
  } finally {
    global.fetch = oldFetch;
    for (const [name, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
  console.log(
    "Passed: source integrity, temporal filters, sparse coverage, exhibition/programme distinctions, institutional and gallery lenses, fail-closed AI access, exact evidence validation, public link discovery, linked-source reading, secret exclusion and rate limiting. No provider requests made.",
  );
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
