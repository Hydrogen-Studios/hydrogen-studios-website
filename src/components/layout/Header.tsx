import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site-config";
import HeaderVisibility from "./HeaderVisibility";
import HeaderGlass from "./HeaderGlass";
import PrimaryNavigation from "./PrimaryNavigation";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <>
      {/* Keep filter definitions outside the header's visibility/opacity boundary. */}
      <HeaderGlass />
      <HeaderVisibility>
        <Link href={site.routes.home} className={styles.logo} aria-label="Hydrogen Studios — Home">
          <Image src="/logos/logoxsmall_white.svg" alt="" width={431} height={491} sizes="39px" className="block h-9 w-auto max-w-none" />
        </Link>
        <PrimaryNavigation />
      </HeaderVisibility>
    </>
  );
}
