"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { memo, useEffect, useMemo, useState } from "react";
import { allDocs, canonicalDocPath, docSections, routeFor } from "@/lib/docs-catalog";
import { headingIndex, parseMarkdown } from "@/lib/markdown-model";
import { Markdown as ArticleMarkdown } from "./markdown";
import { exampleLanguages } from "@/lib/script-languages";


import { movedSection } from "@/lib/moved-sections";
import { RepositoryCards } from "./repository-cards";

// Scroll tracking updates the contents links. Keep stateful article controls
// mounted while the active heading changes.
const Markdown = memo(ArticleMarkdown);

export function DocsShell({ markdown, title, group }: { markdown: string; title: string; group: string }) {
  const pathname = canonicalDocPath(usePathname());
  const headings = useMemo(() => headingIndex(parseMarkdown(markdown)).filter((heading) => (heading.level === 2 || heading.level === 3) && !exampleLanguages.some((language) => language === heading.text)), [markdown]);
  const currentDoc = allDocs.find((doc) => routeFor(doc.slug) === pathname);
  const sourcePath = currentDoc?.sourcePath ?? currentDoc?.source ?? "";
  const parentDoc = allDocs.find((doc) => doc.slug === currentDoc?.parent);
  const projectDocs = allDocs.filter((doc) => doc.project === currentDoc?.project && doc.group === currentDoc?.group);
  const currentIndex = projectDocs.findIndex((doc) => routeFor(doc.slug) === pathname);

  useEffect(() => {
    const followSection = () => {
      const fragment = window.location.hash.slice(1);
      if (!fragment || document.getElementById(fragment)) return;
      const target = movedSection(pathname.slice("/docs/".length), fragment);
      if (target) window.location.replace(routeFor(target));
    };
    followSection();
    window.addEventListener("hashchange", followSection);
    return () => window.removeEventListener("hashchange", followSection);
  }, [pathname]);

  const [active, setActive] = useState("");
  useEffect(() => {
    const sections = headings.map(heading => document.getElementById(heading.id));
    function update() {
      const current = sections.findLast(section => section && section.getBoundingClientRect().top <= 110);
      setActive(current?.id ?? "");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [headings]);
  const links = headings.map(heading => <a key={heading.id} href={`#${heading.id}`}
    aria-current={active === heading.id ? "location" : undefined}
    className={`${heading.level === 3 ? "nested" : ""} ${active === heading.id ? "active" : ""}`}>{heading.text}</a>);

  return <>
      <main id="main-content" tabIndex={-1} className="content doc-content"><div className="breadcrumbs"><Link href="/docs">DOCS</Link><ArrowRight size={13} /><Link href={docSections.find((section) => section.title === currentDoc?.project)?.href ?? "/docs/open-source"}>{currentDoc?.project.toUpperCase()}</Link><ArrowRight size={13} /><span>{group.toUpperCase()}</span><ArrowRight size={13} />{parentDoc ? <><Link href={routeFor(parentDoc.slug)}>{parentDoc.title.toUpperCase()}</Link><ArrowRight size={13} /></> : null}<span>{title.toUpperCase()}</span></div>
      {links.length > 1 && <details className="mobile-toc" key={pathname}><summary>On this page</summary>{links}</details>}
      {currentDoc?.slug === "open-source" ? <><article className="markdown"><Markdown sourcePath={sourcePath} source={markdown.split("## Choose a repository")[0]} /></article><RepositoryCards /><article className="markdown"><Markdown sourcePath={sourcePath} source={`## Choose a repository${markdown.split("## Choose a repository").slice(1).join("## Choose a repository")}`} /></article></> : <article className="markdown"><Markdown sourcePath={sourcePath} source={markdown} /></article>}<nav className="page-pagination" aria-label="Documentation pages">{currentIndex > 0 ? <Link href={routeFor(projectDocs[currentIndex - 1].slug)}><ArrowLeft size={16} /><span><small>PREVIOUS</small>{projectDocs[currentIndex - 1].title}</span></Link> : <span />}{currentIndex < projectDocs.length - 1 ? <Link className="next" href={routeFor(projectDocs[currentIndex + 1].slug)}><span><small>NEXT</small>{projectDocs[currentIndex + 1].title}</span><ArrowRight size={16} /></Link> : null}</nav></main>
    <aside className="on-page"><p>ON THIS PAGE</p>{links}</aside>
  </>;
}
