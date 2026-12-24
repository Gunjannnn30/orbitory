import { NextResponse } from "next/server";
import { getBookBySlug } from "@/content/books";
import { renderBookPdf } from "@/lib/book-pdf";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) {
    return NextResponse.json({ error: { message: "Company book not found." } }, { status: 404 });
  }

  const buffer = await renderBookPdf(book);
  const filename = `orbitory-${book.slug}-book.pdf`;

  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Content-Length": String(buffer.length),
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
