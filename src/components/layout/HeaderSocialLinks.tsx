import { site } from "@/lib/site-config";
import SocialIcon from "@/components/ui/SocialIcon";
import styles from "./Header.module.css";

const accounts = [
  { icon: "discord", label: "Discord", href: site.links.discord },
  { icon: "instagram", label: "Instagram", href: site.links.instagram },
  { icon: "youtube", label: "YouTube", href: site.links.youtube },
] as const;

export default function HeaderSocialLinks({ className }: { className: string }) {
  return (
    <div role="group" aria-label="Social accounts" className={`${styles.socialLinks} ${className}`}>
      {accounts.map(({ icon, label, href }) => (
        <a key={icon} href={href} className={styles.socialLink} aria-label={`Hydrogen Studios on ${label}`} title={label}>
          <SocialIcon name={icon} />
        </a>
      ))}
    </div>
  );
}
