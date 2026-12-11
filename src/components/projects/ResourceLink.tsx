import Link from "next/link";
import TextLink from "@/components/ui/TextLink";
import { secondaryActionClasses } from "@/components/ui/ActionLink";
import themes from "./ProductTheme.module.css";

type ResourceType = "documentation" | "fab" | "demo";

const resourceTextClasses = "inline-flex min-h-11 items-center gap-2.5 border border-transparent py-2.5 font-body text-sm font-bold uppercase!";

function ResourceIcon({ type }: { type: ResourceType }) {
  return (
    <svg className="size-[18px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {type === "documentation" ? <><path d="M12 5.5C9 3.5 5 3.5 2 5v15c3-1.5 7-1.5 10 .5 3-2 7-2 10-.5V5c-3-1.5-7-1.5-10 .5Z" /><path d="M12 5.5v15" /></> : type === "demo" ? <><path d="M12 3v12m-5-5 5 5 5-5" /><path d="M4 15v6h16v-6" /></> : <><path d="M2 3h3l3 13h11l3-9H6" /><circle cx="9" cy="21" r="1" /><circle cx="19" cy="21" r="1" /></>}
    </svg>
  );
}

export default function ResourceLink({ type, href, textStyle = false }: { type: ResourceType; href?: string; textStyle?: boolean }) {
  if (type === "demo") {
    return <button type="button" disabled className={`${resourceTextClasses} max-w-full cursor-not-allowed bg-transparent text-[rgb(255_255_255_/_0.4)] no-underline`}><ResourceIcon type="demo" /><span className="flex flex-wrap items-baseline gap-x-2 text-left"><span className="whitespace-nowrap">Download Demo</span><span className="font-light whitespace-nowrap">· Coming soon</span></span></button>;
  }
  const label = type === "documentation" ? "Documentation" : "View on Fab";
  if (type === "fab" && textStyle) {
    return href ? <TextLink className={resourceTextClasses} href={href}><ResourceIcon type="fab" />{label}</TextLink> : <button type="button" disabled className={`${resourceTextClasses} max-w-full cursor-not-allowed bg-transparent text-[rgb(255_255_255_/_0.4)] no-underline`}><ResourceIcon type="fab" /><span className="flex flex-wrap items-baseline gap-x-2 text-left"><span className="whitespace-nowrap">View on Fab</span><span className="font-light whitespace-nowrap">· Coming soon</span></span></button>;
  }
  if (type === "fab") {
    const className = `inline-flex min-h-11 max-w-full items-center gap-2.5 rounded-button px-4 py-2.5 font-body font-bold uppercase! ${secondaryActionClasses}`;
    return href ? <Link href={href} className={className}><ResourceIcon type={type} />{label}</Link>
      : <button type="button" disabled className={`${className} ${themes.disabledFab}`}><ResourceIcon type={type} /><span className="flex flex-wrap items-baseline gap-x-2 text-left"><span className="whitespace-nowrap">{label}</span><span className="font-light whitespace-nowrap">· Coming soon</span></span></button>;
  }
  return href ? (
    <TextLink className={resourceTextClasses} href={href}><ResourceIcon type={type} />{label}</TextLink>
  ) : (
    <button type="button" disabled className={`${resourceTextClasses} max-w-full cursor-not-allowed bg-transparent text-[rgb(255_255_255_/_0.4)] no-underline`}><ResourceIcon type={type} /><span className="flex flex-wrap items-baseline gap-x-2 text-left"><span className="whitespace-nowrap">{label}</span><span className="font-light whitespace-nowrap">· Pending</span></span></button>
  );
}
