import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BOOKS, getAdjacentBooks, getBookBySlug } from "@/content/books";
import { BookReader } from "@/components/encyclopedia/book-reader";

export function generateStaticParams() {
  return BOOKS.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) return { title: "Book Not Found" };
  return {
    title: `${book.name} — ${book.editionNumber}`,
    description: book.oneMinuteSummary,
  };
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) notFound();
  const { prev, next } = getAdjacentBooks(slug);
  return <BookReader book={book} prevBook={prev} nextBook={next} />;
}
