"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { site } from "@/lib/site-config";
import ActionLink from "@/components/ui/ActionLink";
import styles from "./Header.module.css";

function subscribeHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
  };
}
function getHash() { return window.location.hash; }

export default function PrimaryNavigation() {
  const pathname = usePathname();
  const hash = useSyncExternalStore(subscribeHash, getHash, () => "");
  const [menuOpen, setMenuOpen] = useState(false);
  const [pluginsOpen, setPluginsOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const pluginsRef = useRef<HTMLButtonElement>(null);
  const productPage = pathname === site.routes.avc || pathname === site.routes.hvp;
  const contactCurrent = pathname === site.routes.home && hash === "#find-us" ? "location" : undefined;

  function close() { setMenuOpen(false); setPluginsOpen(false); }

  useEffect(() => {
    const nav = navRef.current;
    const header = nav?.closest("header");
    function dismiss() { setMenuOpen(false); setPluginsOpen(false); }
    function outside(event: PointerEvent) {
      if (nav && !nav.contains(event.target as Node)) dismiss();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (pluginsOpen) { setPluginsOpen(false); pluginsRef.current?.focus(); }
      else if (menuOpen) { setMenuOpen(false); menuRef.current?.focus(); }
    }
    const desktop = window.matchMedia("(min-width: 1100px)");
    function resize() {
      dismiss();
      if (nav?.contains(document.activeElement)) {
        if (desktop.matches) pluginsRef.current?.focus();
        else menuRef.current?.focus();
      }
    }
    header?.addEventListener("studio:header-hidden", dismiss);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    desktop.addEventListener("change", resize);
    return () => {
      header?.removeEventListener("studio:header-hidden", dismiss);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
      desktop.removeEventListener("change", resize);
    };
  }, [menuOpen, pluginsOpen]);

  return (
    <div className={styles.navigation} ref={navRef} onBlur={(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
    }}>
      <button ref={menuRef} type="button" className={styles.menuToggle} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => {
        setMenuOpen(!menuOpen); setPluginsOpen(false);
      }}>{menuOpen ? "CLOSE" : "MENU"}<span aria-hidden="true">{menuOpen ? "−" : "+"}</span></button>
      <nav id="primary-navigation" className={styles.nav} data-open={menuOpen} aria-label="Primary navigation">
        <a className={styles.navLink} href={site.routes.home} aria-current={pathname === site.routes.home ? "page" : undefined} onClick={close}>HOME</a>
        <Link className={styles.navLink} href={site.routes.speedbreak} aria-current={pathname === site.routes.speedbreak ? "page" : undefined} onClick={close}>SPEEDBREAK</Link>
        <div className={styles.plugins} onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setPluginsOpen(false);
        }}>
          <button ref={pluginsRef} type="button" className={styles.navLink} data-active={productPage || pluginsOpen} aria-expanded={pluginsOpen} aria-controls="plugins-directory" onClick={() => setPluginsOpen(!pluginsOpen)}>
            PLUGINS <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor"><path d="m2 4 4 4 4-4" /></svg>
          </button>
          <div id="plugins-directory" hidden={!pluginsOpen} className={styles.panel}>
            {(["avc", "hvp"] as const).map((product, index) => (
              <Link key={product} href={site.routes[product]} className={styles.productLink} aria-current={pathname === site.routes[product] ? "page" : undefined} onClick={close}>
                <span className={styles.productNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span>{site.products[product].toUpperCase()}</span><span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
        <ActionLink className={styles.mobileContact} href={site.anchors.contact} variant="secondary" tone="studio" compact aria-current={contactCurrent} onClick={close}>CONTACT</ActionLink>
      </nav>
      <ActionLink className={styles.desktopContact} href={site.anchors.contact} variant="secondary" tone="studio" compact aria-current={contactCurrent} onClick={close}>CONTACT</ActionLink>
    </div>
  );
}
