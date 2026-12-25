import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BOOKS, getAdjacentBooks, getBookBySlug } from "@/content/books";
import { BookReader } from "@/components/encyclopedia/book-reader";

export function generateStaticParams() {
  return BOOKS.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = getBookBySlug(slug);
  if (!story) return { title: "Story Not Found" };
  return {
    title: `${story.name} — ${story.editionNumber}`,
    description: story.oneMinuteSummary,
  };
}

export default async function StoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getBookBySlug(slug);
  if (!story) notFound();
  const { prev, next } = getAdjacentBooks(slug);
  return <BookReader book={story} prevBook={prev} nextBook={next} />;
}
