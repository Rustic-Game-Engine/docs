import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocsLanding } from "@/components/docs-landing";
import { DocsShell } from "@/components/docs-shell";
import { allDocs, docAliases, routeFor } from "@/lib/docs-catalog";
import { findDoc, readDoc } from "@/lib/docs";
import { markdownRouteFor } from "@/lib/site-url";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: undefined }, ...allDocs.map((doc) => ({ slug: doc.slug.split("/") })), ...Object.keys(docAliases).map((slug) => ({ slug: slug.split("/") }))];
}

export async function generateMetadata({ params }: PageProps<"/docs/[[...slug]]">): Promise<Metadata> {
  const { slug } = await params;
  if (!slug?.length) return { alternates: { canonical: "/" }, title: "Welcome · Rustic Engine Docs", description: "Start building with Rustic Engine or contribute to the documentation website." };
  const doc = findDoc(slug);
  return doc ? { title: `${doc.title} · Rustic Engine Docs`, description: doc.description, alternates: { canonical: routeFor(doc.slug), types: { "text/markdown": markdownRouteFor(doc.slug), "text/plain": "/llms.txt" } } } : {};
}

export default async function DocumentationPage({ params }: PageProps<"/docs/[[...slug]]">) {
  const { slug } = await params;
  if (!slug?.length) return <DocsLanding />;
  const doc = findDoc(slug);
  if (!doc) notFound();
  return <DocsShell markdown={await readDoc(doc.source)} title={doc.title} group={doc.group} />;
}
