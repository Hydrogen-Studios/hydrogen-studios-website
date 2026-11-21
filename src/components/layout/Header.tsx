import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site-config";
import HeaderVisibility from "./HeaderVisibility";
import PrimaryNavigation from "./PrimaryNavigation";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <HeaderVisibility>
      <Link href={site.routes.home} className={styles.logo} aria-label="Hydrogen Studios — Home">
        <Image src="/logos/logo_color.svg" alt="" width={1077} height={491} sizes="(min-width: 1100px) 88px, 84px" className="block h-auto w-full" />
      </Link>
      <PrimaryNavigation />
    </HeaderVisibility>
  );
}
