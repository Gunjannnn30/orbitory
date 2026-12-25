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
  const story = getBookBySlug(slug);
  if (!story) {
    return NextResponse.json({ error: { message: "Company story not found." } }, { status: 404 });
  }

  const buffer = await renderBookPdf(story);
  const filename = `orbitory-${story.slug}-story.pdf`;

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
