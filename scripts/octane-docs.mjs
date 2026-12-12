import { readdir, readFile, mkdir, writeFile, unlink } from "node:fs/promises";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { Marked } from "marked";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(root, "content", "octane-docs");
const output = join(root, "public", "octane-docs", "generated");
const templatePath = join(source, "template.html");
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const e = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[char]);
const urlFor = (page) => `/octane/docs/${page.slug}`;
const iconPaths = {
  suspension: '<path d="M12 2v3l-4 2 8 3-8 3 8 3-4 2v4"/>',
  powertrain: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',
};
const icon = (name) => name ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>` : "";

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function text(value, label) {
  assert(typeof value === "string" && value.trim(), `${label} must be a non-empty string`);
}

function date(value, label) {
  if (value === null) return;
  assert(typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(Date.parse(`${value}T00:00:00Z`)) &&
    new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value, `${label} must be a valid YYYY-MM-DD date or null`);
}

function formattedDate(value) {
  return new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${value}T00:00:00Z`));
}

export function markdown(input, page, headings, ids) {
  const parser = new Marked();
  parser.use({
    walkTokens(token) {
      if (token.type === "html") throw new Error(`${page.id}: raw HTML is not supported in Markdown`);
      if (token.type === "link" || token.type === "image") {
        let url;
        try { url = new URL(token.href, "https://docs.invalid/"); }
        catch { throw new Error(`${page.id}: invalid Markdown URL ${token.href}`); }
        assert(["https:", "http:", "mailto:"].includes(url.protocol) &&
          !token.href.startsWith("//") && !/[\u0000-\u0020\\]/.test(token.href) &&
          !/&#|&[a-z][a-z0-9]+;/i.test(token.href),
        `${page.id}: unsafe Markdown URL ${token.href}`);
      }
    },
    renderer: {
      heading(token) {
        assert(token.depth === 2 || token.depth === 3, `${page.id}: Markdown headings must use ## or ###`);
        const match = token.text.match(/^(.*?)\s+\{#([a-z0-9]+(?:-[a-z0-9]+)*)\}$/);
        assert(match, `${page.id}: Markdown headings need an explicit ID, e.g. ## Title {#title}`);
        const [, title, id] = match;
        text(title, `${page.id} heading`);
        assert(!ids.has(id), `${page.id}: duplicate heading ID ${id}`);
        ids.add(id);
        headings.push({ id, title, level: token.depth });
        return `<h${token.depth} id="${e(id)}">${e(title)}</h${token.depth}>\n`;
      },
    },
  });
  return parser.parse(input).replaceAll("<table>", '<div class="doc-table" tabindex="0" role="region" aria-label="Table"><table>')
    .replaceAll("</table>", "</table></div>");
}

async function loadPages(sourceDir) {
  const pages = new Map();
  const slugs = new Set(["index"]);
  const directory = join(sourceDir, "pages");
  for (const file of (await readdir(directory)).filter((name) => name.endsWith(".json")).sort()) {
    const page = JSON.parse(await readFile(join(directory, file), "utf8"));
    text(page.id, `${file} id`);
    assert(slugPattern.test(page.id) && page.id === file.slice(0, -5), `${file}: ID must match filename`);
    assert(typeof page.slug === "string" && slugPattern.test(page.slug) && !slugs.has(page.slug), `${file}: invalid or duplicate slug`);
    text(page.title, `${file} title`);
    text(page.description, `${file} description`);
    assert(page.pageType === undefined || ["category", "page"].includes(page.pageType), `${file}: invalid page type`);
    assert(["draft", "planned", "published"].includes(page.status), `${file}: invalid documentation status`);
    assert(["unknown", "planned", "in-development", "available", "unavailable"].includes(page.featureStatus), `${file}: invalid feature status`);
    date(page.dateCreated, `${file} dateCreated`);
    date(page.lastModified, `${file} lastModified`);
    assert(!page.dateCreated || !page.lastModified || page.dateCreated <= page.lastModified, `${file}: lastModified precedes dateCreated`);
    assert(page.readingTime === undefined || typeof page.readingTime === "string", `${file}: invalid reading time`);
    assert(page.legacy === undefined || typeof page.legacy === "boolean", `${file}: legacy must be a boolean`);
    assert(page.keywords === undefined || (Array.isArray(page.keywords) && page.keywords.every((word) => typeof word === "string")), `${file}: keywords must be strings`);
    assert(!page.icon || Object.hasOwn(iconPaths, page.icon), `${file}: unknown icon`);
    assert(Array.isArray(page.related) && Array.isArray(page.content), `${file}: related and content must be arrays`);
    page.headings = [];
    page.rendered = [];
    page.searchText = [page.title, page.description, ...(page.keywords || [])];
    const ids = new Set([page.id, "main", "sidebar"]);
    for (const block of page.content) {
      assert(block && typeof block.type === "string", `${file}: invalid content block`);
      if (block.type === "paragraph" || block.type === "callout") {
        text(block.text, `${file} ${block.type}`);
        page.searchText.push(block.text);
        if (block.type === "callout") text(block.title, `${file} callout title`);
        page.rendered.push(block.type === "paragraph" ? `<p>${e(block.text)}</p>` :
          `<div class="preview-notice"><strong>${e(block.title)}</strong><span>${e(block.text)}</span></div>`);
      } else if (block.type === "heading") {
        text(block.text, `${file} heading`);
        page.searchText.push(block.text);
        assert(typeof block.id === "string" && slugPattern.test(block.id) && !ids.has(block.id), `${file}: invalid or duplicate heading ID`);
        ids.add(block.id);
        page.headings.push({ id: block.id, title: block.text, level: 2 });
        page.rendered.push(`<h2 id="${e(block.id)}">${e(block.text)}</h2>`);
      } else if (block.type === "markdown" || block.type === "markdown-file") {
        let body = block.text;
        if (block.type === "markdown-file") {
          assert(typeof block.file === "string" && /^[a-z0-9-]+\.md$/.test(block.file), `${file}: markdown file must be a filename in pages/`);
          body = await readFile(join(directory, block.file), "utf8");
        } else {
          text(body, `${file} Markdown`);
        }
        page.searchText.push(body);
        page.rendered.push(markdown(body, page, page.headings, ids));
      } else if (block.type === "children") {
        page.rendered.push(null);
      } else {
        throw new Error(`${file}: unsupported content block ${block.type}`);
      }
    }
    slugs.add(page.slug);
    pages.set(page.id, page);
  }
  for (const page of pages.values()) {
    for (const id of page.related) assert(typeof id === "string" && pages.has(id), `${page.id}: unknown related page ${id}`);
  }
  return pages;
}

export function navigation(groups, pages) {
  assert(Array.isArray(groups), "navigation groups must be an array");
  const seen = new Set();
  const ordered = [];
  let number = 0;
  function nodes(entries, prefix, ancestors, group) {
    assert(Array.isArray(entries), `${group}: pages must be an array`);
    return entries.map((entry, index) => {
      assert(entry && pages.has(entry.id) && !seen.has(entry.id), `${group}: missing or duplicate page ${entry?.id}`);
      const page = pages.get(entry.id);
      seen.add(entry.id);
      page.number = prefix ? `${prefix}.${index + 1}` : String(++number);
      page.ancestors = ancestors;
      page.group = group;
      ordered.push(page);
      page.children = nodes(entry.children === undefined ? [] : entry.children, page.number, [...ancestors, page], group);
      return page;
    });
  }
  const tree = groups.map((group) => {
    text(group.title, "group title");
    return { title: group.title, pages: nodes(group.pages, "", [], group.title) };
  });
  assert(seen.size === pages.size, `Pages missing from navigation: ${[...pages.keys()].filter((id) => !seen.has(id)).join(", ")}`);
  return { tree, ordered };
}

function navigationNode(page, current, prefix) {
  const active = page === current;
  const expanded = current?.ancestors.includes(page) || active;
  const childrenId = `${prefix}-${page.id}`;
  const toggle = page.children.length ? `<button type="button" class="doc-nav-toggle" aria-expanded="${Boolean(expanded)}" aria-controls="${childrenId}" aria-label="Toggle ${e(page.title)} topics"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9.5l5 5 5-5"/></svg></button>` : "";
  const children = page.children.length ? `<div class="doc-nav-children" id="${childrenId}" data-open="${Boolean(expanded)}"><div class="nav-children">${page.children.map((child) => navigationNode(child, current, prefix)).join("")}</div></div>` : "";
  return `<div class="doc-nav-node"><div class="doc-nav-row${toggle ? " has-children" : ""}"><a href="${urlFor(page)}" class="${active ? "active" : ""}"${active ? ' aria-current="page"' : ""}><span class="chapter-num">${page.number}</span><span>${e(page.title)}</span></a>${toggle}</div>${children}</div>`;
}

function sidebar(tree, current) {
  return tree.map((group) => `<div class="nav-group"><p class="nav-label">${e(group.title)}</p>${group.pages.map((page) => navigationNode(page, current, "children")).join("")}</div>`).join("");
}

function directory(tree) {
  return `<div class="directory">${tree.map((group) => `<section class="directory-group"><h3>${e(group.title)}</h3>${group.pages.map((page) => navigationNode(page, null, "directory-children")).join("")}</section>`).join("")}</div>`;
}

function crumbs(page) {
  const divider = '<span class="crumb-divider" aria-hidden="true">/</span>';
  if (!page) return '<span aria-current="page">Documentation</span>';
  return `<a href="/octane/docs">Documentation</a>${divider}<span>${e(page.group)}</span>${page.ancestors.map((p) => `${divider}<a href="${urlFor(p)}">${e(p.title)}</a>`).join("")}${divider}<span aria-current="page">${e(page.title)}</span>`;
}

function cards(page) {
  if (!page.children.length) return "";
  return `<div class="quick-links category-cards">${page.children.map((child) =>
    `<a class="quick-card" href="${urlFor(child)}">${icon(child.icon)}<strong>${e(child.title)}</strong><span>${e(child.description)}</span></a>`).join("")}</div>`;
}

function article(page, ordered) {
  const time = page.lastModified ? `<span>Last updated: <time datetime="${page.lastModified}">${formattedDate(page.lastModified)}</time></span>` : "";
  const reading = page.readingTime ? `<span class="read-time">${time ? '<span class="meta-separator" aria-hidden="true">•</span>' : ""}${e(page.readingTime)}</span>` : "";
  const position = ordered.indexOf(page);
  const turn = (p, label) => p ? `<a href="${urlFor(p)}"><small>${label}</small><strong>${e(p.title)}</strong></a>` : "<span></span>";
  const body = page.rendered.map((part) => part ?? `</div>${cards(page)}<div class="prose">`).join("\n");
  return `<article class="chapter"><header class="chapter-heading"><h1 id="${page.id}"${page.icon ? ' class="with-icon"' : ""}>${icon(page.icon)}<span>${e(page.title)}</span></h1>${time || reading ? `<div class="chapter-meta">${time}${reading}</div>` : ""}<p class="chapter-summary">${e(page.description)}</p></header><div class="prose">${body}</div><nav class="page-turn" aria-label="Topic navigation">${turn(ordered[position - 1], "Previous")}${turn(ordered[position + 1], "Next")}</nav></article>`;
}

function replaceOnce(input, pattern, replacement, name) {
  assert(pattern.test(input), `Template missing ${name}`);
  return input.replace(pattern, () => replacement);
}

function render(template, page, tree, ordered, legacy) {
  let html = template;
  html = replaceOnce(html, /<nav class="chapter-nav"[\s\S]*?<\/nav>/, `<nav class="chapter-nav" aria-label="Documentation topics">${sidebar(tree, page)}</nav>`, "sidebar");
  html = replaceOnce(html, /<nav id="breadcrumb"[^>]*>[\s\S]*?<\/nav>/, `<nav id="breadcrumb" aria-label="Breadcrumb">${crumbs(page)}</nav>`, "breadcrumb");
  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${e(page ? page.title : "Overview")} · OCTANE Documentation</title>`, "title");
  if (page) {
    html = replaceOnce(html, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="https://hydrogenstudios.us${urlFor(page)}">`, "canonical URL");
    html = replaceOnce(html, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${e(page.description)}">`, "description");
    html = html.replace("</head>", `<meta name="docs:id" content="${e(page.id)}">\n${page.pageType ? `<meta name="docs:page-type" content="${page.pageType}">\n` : ""}<meta name="docs:status" content="${e(page.status)}">\n<meta name="docs:feature-status" content="${e(page.featureStatus)}">\n${page.dateCreated ? `<meta name="docs:date-created" content="${page.dateCreated}">\n` : ""}${page.lastModified ? `<meta name="docs:last-modified" content="${page.lastModified}">\n` : ""}</head>`);
  }
  if (page) {
    html = replaceOnce(html, /<section id="overview" class="overview">[\s\S]*?<!-- GENERATED_ARTICLE -->/, article(page, ordered), "content");
  } else {
    html = replaceOnce(html, /<!-- GENERATED_DIRECTORY -->/, directory(tree), "directory marker");
    html = replaceOnce(html, /<!-- GENERATED_ARTICLE -->/, "", "article marker");
    html = html.replace('class="overview-link"', 'class="overview-link active" aria-current="page"');
    html = html.replace(/href="#([a-z0-9-]+)"/g, (full, id) => legacy[id] ? `href="${legacy[id]}"` : full);
  }
  const toc = page ? page.headings : [{ id: "quick-title", title: "Quick access" }, { id: "library-title", title: "Explore the documentation" }];
  const related = page ? page.related.map((id) => ordered.find((p) => p.id === id)) : [ordered[0], ordered[1]].filter(Boolean);
  html = html.replace('<nav id="page-toc" aria-label="On this page"></nav>', `<nav id="page-toc" aria-label="On this page">${toc.map((h) => `<a href="#${h.id}"${h.level === 3 ? ' class="deep"' : ""}>${e(h.title)}</a>`).join("")}</nav>`);
  html = html.replace('<nav id="related-topics" aria-label="Related topics"></nav>', `<nav id="related-topics" aria-label="Related topics">${related.map((p) => `<a href="${urlFor(p)}">${e(p.title)}</a>`).join("")}</nav>`);
  html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, '<noscript><style>.doc-nav-children{grid-template-rows:1fr!important;visibility:visible!important}.doc-nav-toggle,.sidebar-close,.search-trigger,.menu-toggle,#theme-toggle,#print-button{display:none}.sidebar{position:static;transform:none;visibility:visible;width:auto}.shell{margin:0}</style></noscript>');
  const data = JSON.stringify({ legacy }).replace(/</g, "\\u003c");
  return html.replace("</body>", `<script type="application/json" id="docs-data">${data}</script>\n</body>`);
}

export async function build({ sourceDir = source, outputDir = output, template = templatePath } = {}) {
  const pages = await loadPages(sourceDir);
  const { groups } = JSON.parse(await readFile(join(sourceDir, "navigation.json"), "utf8"));
  const { tree, ordered } = navigation(groups, pages);
  const legacy = {};
  const entries = [];
  for (const page of ordered) {
    const path = urlFor(page);
    if (page.legacy) {
      for (const id of [page.id, ...page.headings.map((h) => h.id)]) {
        assert(!Object.hasOwn(legacy, id), `Duplicate legacy anchor: ${id}`);
        legacy[id] = id === page.id ? path : `${path}#${id}`;
      }
    }
    entries.push({ title: page.title, page: page.title, url: path, text: page.searchText.join(" ").toLowerCase() });
    for (const h of page.headings) entries.push({ title: h.title, page: page.title, url: `${path}#${h.id}`, text: `${h.title} ${page.title} ${page.description}`.toLowerCase() });
  }
  const layout = await readFile(template, "utf8");
  const files = new Map([
    ["index.html", render(layout, null, tree, ordered, legacy)],
    ["search.json", JSON.stringify(entries)],
    ["routes.json", JSON.stringify(["/octane/docs", ...ordered.map(urlFor)])],
  ]);
  for (const page of ordered) files.set(`${page.slug}.html`, render(layout, page, tree, ordered, legacy));
  await mkdir(outputDir, { recursive: true });
  let old = [];
  try { old = JSON.parse(await readFile(join(outputDir, ".generated.json"), "utf8")); }
  catch (error) { if (error.code !== "ENOENT") throw error; }
  assert(Array.isArray(old) && old.every((name) => typeof name === "string" && /^(?:(?:index|[a-z0-9-]+)\.html|(?:search|routes)\.json)$/.test(name)), "Invalid generated file list");
  for (const [name, content] of files) await writeFile(join(outputDir, name), content);
  for (const name of old) if (!files.has(name)) await unlink(join(outputDir, name));
  await writeFile(join(outputDir, ".generated.json"), JSON.stringify([...files.keys()], null, 2) + "\n");
  console.log(`Generated ${ordered.length} OCTANE documentation pages.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await build();
}
