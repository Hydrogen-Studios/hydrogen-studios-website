"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { site } from "@/lib/site-config";
import HeaderSocialLinks from "./HeaderSocialLinks";
import styles from "./Header.module.css";

const desktopQuery = "(min-width: 1100px)";
function subscribeDesktop(onChange: () => void) {
  const query = window.matchMedia(desktopQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const getDesktop = () => window.matchMedia(desktopQuery).matches;
const getServerDesktop = () => false;

export default function PrimaryNavigation() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [pluginsOpen, setPluginsOpen] = useState(false);
  const desktopLayout = useSyncExternalStore(subscribeDesktop, getDesktop, getServerDesktop);
  const navRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const pluginsRef = useRef<HTMLButtonElement>(null);
  const productPage = pathname === site.routes.dynacam || pathname === site.routes.octane;

  function close() { setMenuOpen(false); setPluginsOpen(false); }

  useEffect(() => {
    const nav = navRef.current;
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
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    desktop.addEventListener("change", resize);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
      desktop.removeEventListener("change", resize);
    };
  }, [menuOpen, pluginsOpen]);

  return (
    <div className={styles.navigation} ref={navRef} onBlur={(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
    }}>
      <button ref={menuRef} type="button" className={styles.menuToggle} aria-label={menuOpen ? "CLOSE" : "MENU"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => {
        setMenuOpen(!menuOpen); setPluginsOpen(false);
      }}><span className={styles.menuLabel} aria-hidden="true"><span className={styles.menuLabelOpen}>MENU</span><span className={styles.menuLabelClose}>CLOSE</span></span><svg className={styles.menuSymbol} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" aria-hidden="true"><path d="M5 12h14" /><path className={styles.menuSymbolVertical} d="M12 5v14" /></svg></button>
      <div className={styles.mobileDrawer} data-open={menuOpen} inert={!desktopLayout && !menuOpen}>
      <div className={styles.mobileDrawerContent}>
      <nav id="primary-navigation" className={styles.nav} data-header-glass="menu" data-open={menuOpen} aria-label="Primary navigation">
        <a className={styles.navLink} href={site.routes.home} aria-current={pathname === site.routes.home ? "page" : undefined} onClick={close}>HOME</a>
        <Link className={styles.navLink} href={site.routes.speedbreak} aria-current={pathname === site.routes.speedbreak ? "page" : undefined} onClick={close}>SPEEDBREAK</Link>
        <div className={styles.plugins} onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setPluginsOpen(false);
        }}>
          <button ref={pluginsRef} type="button" className={styles.navLink} data-active={productPage || pluginsOpen} aria-expanded={pluginsOpen} aria-controls="plugins-directory" onClick={() => setPluginsOpen(!pluginsOpen)}>
            PLUGINS <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor"><path d="m2 4 4 4 4-4" /></svg>
          </button>
          <div id="plugins-directory" className={styles.drawer} data-open={pluginsOpen} aria-hidden={!pluginsOpen} inert={!pluginsOpen}>
            <div className={styles.drawerContent}>
              <div className={styles.panel} data-header-glass="plugins">
                {(["dynacam", "octane"] as const).map((product, index) => (
                  <Link key={product} href={site.routes[product]} className={styles.productLink} data-product={product} aria-current={pathname === site.routes[product] ? "page" : undefined} onClick={close}>
                    <span className={styles.productNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <span>{product === "octane" ? "OCTANE" : site.products[product].toUpperCase()}</span><span aria-hidden="true">↗</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
        <HeaderSocialLinks className={styles.mobileSocials} />
      </nav>
      </div>
      </div>
      <HeaderSocialLinks className={styles.desktopSocials} />
    </div>
  );
}
