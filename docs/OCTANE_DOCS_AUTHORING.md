# Authoring the OCTANE documentation

The documentation is generated as static HTML. Page data lives in
`content/octane-docs/pages/`; `content/octane-docs/navigation.json` controls
the category labels, nesting, and order. The consolidated outline contains eight
groups and 213 pages. Each page has its own Markdown file; all content is
planned and does not confirm product functionality.

Run `npm run docs:build` after editing. `npm run dev` and `npm run build` run
the generator automatically before Next.js starts or builds. Restart the dev
server after changing documentation content; the generator does not watch files.
Generated files in `public/octane-docs/generated/` are build output, not source.
Run `npm run docs:test` for the focused generator tests.

## Add a page

Create `content/octane-docs/pages/example.json`:

```json
{
  "id": "example",
  "slug": "example",
  "title": "Example",
  "description": "A short description.",
  "pageType": "page",
  "status": "draft",
  "featureStatus": "unknown",
  "dateCreated": null,
  "lastModified": null,
  "related": [],
  "keywords": ["alternative search term"],
  "content": [
    { "type": "callout", "title": "Draft", "text": "Content is pending." },
    { "type": "markdown-file", "file": "example.md" }
  ]
}
```

The ID must match the JSON filename and remain stable. The slug is the
independent URL segment, so rearranging navigation does not change the page
URL. IDs, slugs, and heading IDs use lowercase letters, digits, and hyphens.
Slugs must be unique. Changing a published slug requires a redirect; redirects
are not generated automatically.

Create `content/octane-docs/pages/example.md` for the page's written content
and headings. It may be empty until content is ready.

Dates are manually maintained ISO dates (`YYYY-MM-DD`), or `null` when
unknown. They are never inferred from build time or filesystem timestamps.
`lastModified` is shown on the page when present. Optional `readingTime` is
displayed as supplied; don't add invented estimates. The page metadata also
supports optional `pageType` (`category` or `page`), `icon` (`suspension` or
`powertrain`), and `keywords`.
`related` contains IDs of existing pages.

Documentation statuses are `draft`, `planned`, and `published`. Feature status
is separate: `unknown`, `planned`, `in-development`, `available`, or
`unavailable`. These fields are metadata; they do not establish that a feature
exists. **All generated pages are public and indexable, including drafts.**
Status-based public filtering is not implemented. Planned section headings are
anchors within their parent page, not sidebar pages; their content is pending.
The generated routes are
included in the site's sitemap; indexing is ultimately up to search engines.

## Organize and number pages

Add the ID to a group in `navigation.json`. A page can have children:

```json
{
  "title": "Example category",
  "pages": [
    {
      "id": "example",
      "children": [{ "id": "another-example" }]
    }
  ]
}
```

List order determines the automatic numbering: top-level pages continue across
groups, and children receive numbers such as `2.1` and `2.1.1`. Group labels
are not numbered. Each page must appear exactly once in the navigation. Add a
`{ "type": "children" }` content block to a parent page to show cards for its
children. Breadcrumbs, previous/next links, the sidebar, and the overview's
expandable documentation directory use the same tree and numbering.
The header navigation button opens the sidebar as an overlay; without
JavaScript, the expanded navigation remains available above the page content.
The header logo links to the documentation overview, and the sidebar includes
a direct link to the OCTANE product page.

The existing homepage is maintained in `content/octane-docs/template.html`.
Links there must be updated if their target pages or anchors change. The
previous preview URLs are not redirected to the consolidated pages.

## Write content

Use the page's Markdown file for ordinary content and headings. JSON holds
metadata, its Markdown file reference, and specialized blocks such as
`callout` and `children`. A Markdown file must be a `.md` filename in the same
`pages/` directory. Standard Markdown paragraphs,
lists, links, images, tables, and fenced code blocks are supported. Raw HTML is
rejected, and unsafe link protocols are rejected. Use ordinary `&` rather
than HTML entities in Markdown URLs.

Use explicit, stable IDs on Markdown headings:

```markdown
## Overview {#overview}

Content goes here.

### Details {#details}

More content goes here.
```

Use only level-two and level-three headings; the page title supplies the
level-one heading. Heading IDs must be unique within the page. These headings
populate the page's table of contents and can be linked directly. Keep section
headings in Markdown rather than adding JSON heading blocks.

The build fails on invalid JSON, missing or duplicate pages, broken related
references, invalid dates, unknown block types, unsafe Markdown, or duplicate
heading IDs. Build errors must be resolved rather than ignored. The generator
does not yet provide equations, interactive demos, or full production
publication controls.
