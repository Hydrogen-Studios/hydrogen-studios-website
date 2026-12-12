(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const { legacy } = JSON.parse($("#docs-data").textContent);
  const sidebar = $("#sidebar");
  const shell = $(".shell");
  const scrim = $(".mobile-scrim");
  const menuButton = $(".menu-toggle");
  const closeMenuButton = $(".sidebar-close");
  const dialog = $(".search-dialog");
  const input = $("#search-input");
  const results = $("#search-results");
  const summary = $("#search-summary");
  const themeButton = $("#theme-toggle");
  let found = [];
  let selected = 0;
  let entries = null;
  let searchRequest = null;

  if (location.pathname.replace(/\/$/, "") === "/octane/docs" && location.hash) {
    let id = "";
    try { id = decodeURIComponent(location.hash.slice(1)); }
    catch (error) { console.warn("Invalid documentation anchor.", error); }
    if (legacy[id]) {
      location.replace(legacy[id]);
      return;
    }
  }

  function menu(open) {
    const wasOpen = sidebar.classList.contains("open");
    sidebar.classList.toggle("open", open);
    scrim.hidden = !open;
    sidebar.inert = !open;
    shell.inert = open;
    if (open) {
      sidebar.setAttribute("role", "dialog");
      sidebar.setAttribute("aria-modal", "true");
    } else {
      sidebar.removeAttribute("role");
      sidebar.removeAttribute("aria-modal");
    }
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", `${open ? "Close" : "Open"} documentation navigation`);
    document.body.style.overflow = open ? "hidden" : "";
    if (open && !wasOpen) closeMenuButton.focus({ preventScroll: true });
    else if (!open && wasOpen) menuButton.focus({ preventScroll: true });
  }
  menuButton.addEventListener("click", () => menu(!sidebar.classList.contains("open")));
  closeMenuButton.addEventListener("click", () => menu(false));
  scrim.addEventListener("click", () => menu(false));
  sidebar.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const focusable = [...sidebar.querySelectorAll("a[href], button:not([disabled])")].filter((element) => !element.closest("[inert]") && element.getClientRects().length);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  menu(false);

  const toggles = $$(".doc-nav-toggle");
  let expanded = {};
  try {
    const stored = JSON.parse(sessionStorage.getItem("octane-docs-expanded") || "{}");
    if (stored && typeof stored === "object" && !Array.isArray(stored)) expanded = stored;
    else console.warn("Invalid documentation navigation state.");
  }
  catch (error) { console.warn("Could not load documentation navigation state.", error); }
  function setExpanded(button, open) {
    button.setAttribute("aria-expanded", String(open));
    const children = document.getElementById(button.getAttribute("aria-controls"));
    if (!open && children.contains(document.activeElement)) button.focus({ preventScroll: true });
    children.inert = !open;
    children.dataset.open = String(open);
  }
  toggles.forEach((button) => {
    const key = button.getAttribute("aria-controls");
    const activeBranch = button.getAttribute("aria-expanded") === "true";
    setExpanded(button, activeBranch || expanded[key] === true);
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") !== "true";
      setExpanded(button, open);
      expanded[key] = open;
      try { sessionStorage.setItem("octane-docs-expanded", JSON.stringify(expanded)); }
      catch (error) { console.warn("Could not save documentation navigation state.", error); }
    });
  });
  const active = $(".chapter-nav [aria-current=page]");
  if (active) active.scrollIntoView({ block: "nearest", inline: "nearest" });

  function theme(value) {
    document.documentElement.dataset.theme = value;
    themeButton.setAttribute("aria-label", `Switch to ${value === "dark" ? "light" : "dark"} theme`);
    themeButton.title = themeButton.getAttribute("aria-label");
    try { localStorage.setItem("octane-docs-theme", value); }
    catch (error) { console.warn("Could not save the documentation theme.", error); }
  }
  let savedTheme = "dark";
  try { savedTheme = localStorage.getItem("octane-docs-theme") || "dark"; }
  catch (error) { console.warn("Could not load the documentation theme.", error); }
  theme(savedTheme === "light" ? "light" : "dark");
  themeButton.addEventListener("click", () => theme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
  $("#print-button").addEventListener("click", () => window.print());

  function showResults() {
    const tokens = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    found = tokens.length ? entries.filter((entry) => tokens.every((token) => entry.text.includes(token))) : entries.filter((entry) => entry.title === entry.page);
    found = found.slice(0, 24);
    selected = 0;
    results.replaceChildren();
    summary.textContent = tokens.length ? `${found.length} ${found.length === 1 ? "result" : "results"}` : "Browse documentation topics";
    if (!found.length) {
      const empty = document.createElement("div");
      empty.className = "search-empty";
      empty.textContent = "No matching topics. Try a broader search.";
      results.append(empty);
      input.removeAttribute("aria-activedescendant");
      return;
    }
    found.forEach((entry, index) => {
      const link = document.createElement("a");
      link.href = entry.url;
      link.className = `search-result${index === 0 ? " selected" : ""}`;
      link.id = `search-option-${index}`;
      link.setAttribute("role", "option");
      link.setAttribute("aria-selected", String(index === 0));
      const context = document.createElement("span");
      context.className = "result-context";
      context.textContent = entry.page;
      const title = document.createElement("strong");
      title.textContent = entry.title;
      link.append(context, title);
      results.append(link);
    });
    input.setAttribute("aria-activedescendant", "search-option-0");
  }
  async function openSearch() {
    if (sidebar.classList.contains("open")) menu(false);
    if (!dialog.open) dialog.showModal();
    input.focus();
    input.select();
    if (!entries) {
      summary.textContent = "Loading documentation search…";
      results.replaceChildren();
      try {
        searchRequest = searchRequest || fetch("/octane-docs/generated/search.json").then((response) => {
          if (!response.ok) throw new Error(`Search index returned ${response.status}`);
          return response.json();
        });
        entries = await searchRequest;
      } catch (error) {
        searchRequest = null;
        console.error("Could not load documentation search.", error);
        summary.textContent = "Search is unavailable. Close and reopen it to try again.";
        return;
      }
    }
    showResults();
  }
  $$(".search-trigger").forEach((button) => button.addEventListener("click", openSearch));
  $("#search-close").addEventListener("click", () => dialog.close());
  input.addEventListener("input", () => { if (entries) showResults(); });
  input.addEventListener("keydown", (event) => {
    if ((event.key === "ArrowDown" || event.key === "ArrowUp") && found.length) {
      event.preventDefault();
      selected = (selected + (event.key === "ArrowDown" ? 1 : -1) + found.length) % found.length;
      [...results.children].forEach((link, index) => {
        link.classList.toggle("selected", index === selected);
        link.setAttribute("aria-selected", String(index === selected));
      });
      input.setAttribute("aria-activedescendant", `search-option-${selected}`);
      results.children[selected].scrollIntoView({ block: "nearest" });
    } else if (event.key === "Enter" && found[selected]) {
      event.preventDefault();
      location.href = found[selected].url;
    }
  });
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openSearch();
    } else if (event.key === "/" && !event.ctrlKey && !event.metaKey && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
      event.preventDefault();
      openSearch();
    } else if (event.key === "Escape") {
      if (dialog.open) dialog.close();
      else menu(false);
    }
  });

  const tocLinks = $$("#page-toc a");
  const headings = tocLinks.map((link) => document.getElementById(link.hash.slice(1))).filter(Boolean);
  const progress = $(".reading-progress span");
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = max > 0 ? `${Math.max(0, Math.min(100, scrollY / max * 100))}%` : "0";
    let activeHeading = headings[0];
    headings.forEach((heading) => { if (heading.getBoundingClientRect().top <= 130) activeHeading = heading; });
    tocLinks.forEach((link) => link.classList.toggle("active", activeHeading && link.hash === `#${activeHeading.id}`));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
