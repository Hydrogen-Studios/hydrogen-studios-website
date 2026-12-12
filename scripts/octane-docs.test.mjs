import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { build, markdown, navigation } from "./octane-docs.mjs";

test("numbers nested pages in order across navigation groups", () => {
  const pages = new Map(["first", "parent", "child", "grandchild", "last"].map((id) => [id, { id }]));
  const { ordered } = navigation([
    { title: "First group", pages: [{ id: "first" }] },
    { title: "Second group", pages: [{ id: "parent", children: [
      { id: "child", children: [{ id: "grandchild" }] },
      { id: "last" },
    ] }] },
  ], pages);
  assert.deepEqual(ordered.map((page) => page.number), ["1", "2", "2.1", "2.1.1", "2.2"]);
  assert.deepEqual(pages.get("grandchild").ancestors.map((page) => page.id), ["parent", "child"]);
});

test("rejects duplicated and unlisted navigation pages", () => {
  assert.throws(() => navigation([{ title: "Group", pages: [{ id: "a" }, { id: "a" }] }], new Map([["a", { id: "a" }]])), /duplicate page/);
  assert.throws(() => navigation([{ title: "Group", pages: [] }], new Map([["a", { id: "a" }]])), /missing from navigation/);
});

test("keeps category navigation, authored pages, and in-page sections distinct", async () => {
  const source = resolve("content", "octane-docs");
  const { groups } = JSON.parse(await readFile(join(source, "navigation.json"), "utf8"));
  const simulation = groups.find((group) => group.title === "SIMULATION");
  const physics = simulation.pages.find((page) => page.id === "vehicle-physics");
  const contact = physics.children.find((page) => page.id === "wheel-contact");
  const models = contact.children.find((page) => page.id === "contact-detection-models");
  const geometry = contact.children.find((page) => page.id === "contact-geometry-and-resolution");
  assert.equal(models.children, undefined);
  assert.equal(geometry.children, undefined);
  const page = JSON.parse(await readFile(join(source, "pages", `${geometry.id}.json`), "utf8"));
  assert.equal(page.status, "draft");
  assert.equal(page.featureStatus, "unknown");
  const content = page.content.find((block) => block.type === "markdown-file");
  const body = await readFile(join(source, "pages", content.file), "utf8");
  assert.match(body, /## Weighted Contact Resolution \{#weighted-contact-resolution\}/);
  const modelBody = await readFile(join(source, "pages", `${models.id}.md`), "utf8");
  assert.match(modelBody, /## Line Trace \{#line-trace\}/);
  const alignment = await readFile(join(source, "pages", "wheel-alignment.md"), "utf8");
  assert.match(alignment, /## Steering Axis Geometry \{#steering-axis-geometry\}[\s\S]*### Mechanical Trail \{#mechanical-trail\}/);
});

test("renders Markdown sections, code and tables with stable anchors", () => {
  const headings = [];
  const html = markdown("## Example {#example}\n\nText with **emphasis**.\n\n```js\nconst a = 1;\n```\n\n| A | B |\n| - | - |\n| 1 | 2 |", { id: "test" }, headings, new Set());
  assert.match(html, /<h2 id="example">Example<\/h2>/);
  assert.match(html, /<strong>emphasis<\/strong>/);
  assert.match(html, /<pre><code class="language-js">/);
  assert.match(html, /class="doc-table"/);
  assert.deepEqual(headings, [{ id: "example", title: "Example", level: 2 }]);
});

test("rejects unsafe Markdown and ambiguous section anchors", () => {
  const render = (source) => markdown(source, { id: "test" }, [], new Set());
  assert.throws(() => render("<script>alert(1)</script>"), /raw HTML/);
  assert.throws(() => render("[unsafe](javascript:alert%281%29)"), /unsafe Markdown URL/);
  assert.throws(() => render("[unsafe](javascript&#58;alert(1))"), /unsafe Markdown URL/);
  assert.throws(() => render("[unsafe](javascript&colon;alert(1))"), /unsafe Markdown URL/);
  assert.throws(() => render("## Missing ID"), /explicit ID/);
  assert.throws(() => render("## One {#same}\n\n## Two {#same}"), /duplicate heading ID/);
});

test("builds pages, metadata, search and navigation from authored files", async (t) => {
  const dir = await mkdtemp(join(tmpdir(), "octane-docs-test-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const sourceDir = join(dir, "source");
  const outputDir = join(dir, "output");
  const pages = join(sourceDir, "pages");
  await mkdir(pages, { recursive: true });
  const example = {
    id: "example", slug: "example", title: "Example", description: "An example",
    pageType: "category", status: "draft", featureStatus: "unknown", dateCreated: "2026-12-01",
    lastModified: "2026-12-12", readingTime: "2 min read", related: [],
    content: [{ type: "markdown-file", file: "example.md" }],
  };
  await writeFile(join(pages, "example.json"), JSON.stringify(example));
  await writeFile(join(pages, "child.json"), JSON.stringify({
    ...example, id: "child", slug: "child", title: "Child", lastModified: null,
    readingTime: undefined, content: [{ type: "markdown-file", file: "child.md" }],
  }));
  await writeFile(join(pages, "example.md"), "## Details {#details}\n\nSearchable content.\n\n### More detail {#more-detail}\n\nAdditional content.");
  await writeFile(join(pages, "child.md"), "");
  await writeFile(join(sourceDir, "navigation.json"), JSON.stringify({
    groups: [{ title: "Examples", pages: [{ id: "example", children: [{ id: "child" }] }] }],
  }));
  const options = { sourceDir, outputDir, template: resolve("content", "octane-docs", "template.html") };
  await build(options);
  const html = await readFile(join(outputDir, "example.html"), "utf8");
  const search = JSON.parse(await readFile(join(outputDir, "search.json"), "utf8"));
  const routes = JSON.parse(await readFile(join(outputDir, "routes.json"), "utf8"));
  assert.match(html, /<h2 id="details">Details<\/h2>/);
  assert.match(html, /<h3 id="more-detail">More detail<\/h3>/);
  assert.match(html, /<a href="#details">Details<\/a><a href="#more-detail" class="deep">More detail<\/a>/);
  assert.match(html, /name="docs:date-created" content="2026-12-01"/);
  assert.match(html, /name="docs:page-type" content="category"/);
  assert.match(html, /name="docs:status" content="draft"/);
  assert.match(html, /<div class="chapter-meta"><span>Last updated: <time datetime="2026-12-12">December 12, 2026<\/time><\/span><span class="read-time"><span class="meta-separator" aria-hidden="true">•<\/span>2 min read<\/span><\/div><p class="chapter-summary">An example<\/p>/);
  const childHtml = await readFile(join(outputDir, "child.html"), "utf8");
  assert.doesNotMatch(childHtml, /class="chapter-meta"/);
  assert.match(childHtml, /<p class="chapter-summary">An example<\/p>/);
  assert.match(html, /name="robots" content="index, follow"/);
  assert.match(html, /rel="canonical" href="https:\/\/hydrogenstudios\.us\/octane\/docs\/example"/);
  assert.deepEqual(routes, ["/octane/docs", "/octane/docs/example", "/octane/docs/child"]);
  assert.match(html, /<span class="chapter-num">1<\/span>/);
  assert.match(html, /aria-expanded="true" aria-controls="children-example"/);
  assert.match(html, /id="children-example" data-open="true"/);
  assert.match(html, /class="doc-nav-toggle"[^>]*><svg[^>]*><path d="M7 9\.5l5 5 5-5"\/><\/svg>/);
  assert.ok(search.some((entry) => entry.text.includes("searchable content")));
  assert.ok(search.some((entry) => entry.url === "/octane/docs/example#details"));

  await rm(join(pages, "child.md"));
  await assert.rejects(build(options), /ENOENT/);
  await writeFile(join(pages, "child.md"), "");
  example.pageType = "invalid";
  await writeFile(join(pages, "example.json"), JSON.stringify(example));
  await assert.rejects(build(options), /invalid page type/);
  example.pageType = "category";
  example.content = [{ type: "markdown", text: "## Invalid heading" }];
  await writeFile(join(pages, "example.json"), JSON.stringify(example));
  await assert.rejects(build(options), /explicit ID/);
  assert.equal(await readFile(join(outputDir, "example.html"), "utf8"), html);
});
