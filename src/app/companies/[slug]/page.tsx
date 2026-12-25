import { redirect } from "next/navigation";
import { getBookBySlug } from "@/content/books";

export default async function OldCompanyRedirect({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (getBookBySlug(slug)) {
    redirect(`/stories/${slug}`);
  }
  redirect("/?stage=solar");
}
