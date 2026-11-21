import type { ReactNode } from "react";
import Link from "next/link";
import Container from "@/components/layout/Container";
import ChapterLabel from "@/components/ui/ChapterLabel";
import themes from "./ProductTheme.module.css";

const projectThemes = { studio: "", speedbreak: themes.speedbreak, avc: themes.avc };

type ProjectPageProps = {
  backHref: string;
  backLabel: string;
  category: string;
  title: ReactNode;
  theme?: keyof typeof projectThemes;
  children: ReactNode;
};

export default function ProjectPage({ backHref, backLabel, category, title, theme = "studio", children }: ProjectPageProps) {
  return (
    <section className={`${projectThemes[theme]} ${theme === "studio" ? "" : themes.page}`} aria-labelledby="project-title">
      <Container className="pt-32 pb-16 tablet:pt-40 tablet:pb-[100px]">
        <Link href={backHref} className="mb-[30px] inline-flex min-h-11 items-center text-sm text-project-text underline underline-offset-[6px] hover:decoration-2">{backLabel}</Link>
        <ChapterLabel className={theme === "speedbreak" ? "border-l-[3px] border-hot-pink pl-4" : ""}>{category}</ChapterLabel>
        <h1 id="project-title" className={`mt-[26px] mb-[30px] text-[clamp(3.5rem,12vw,5.8rem)] leading-[1.1] tracking-[-.015em] tablet:mb-[45px] tablet:text-[clamp(3.7rem,8.7vw,8.5rem)] ${theme === "speedbreak" ? "text-project-soft uppercase" : theme === "avc" ? "text-project-soft" : ""}`}>{title}</h1>
        {children}
      </Container>
    </section>
  );
}

export function ProjectOverview({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-[35px] grid grid-cols-1 gap-[25px] border-t border-project-border pt-[25px] tablet:mb-[50px] tablet:grid-cols-[1fr_1.3fr] tablet:gap-20 tablet:pt-[35px]">
      <h2 className="max-w-[500px] text-[clamp(2.25rem,3.7vw,3.8rem)] leading-[1.15]">{title}</h2>
      <div className="[&>p]:max-w-[650px] [&>p]:text-[#b9c9df] [&>p+p]:mt-[22px]">{children}</div>
    </div>
  );
}
