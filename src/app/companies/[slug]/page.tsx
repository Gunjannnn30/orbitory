import { redirect } from "next/navigation";

export default async function OldCompanyRedirect({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const valid = new Set(["zomato", "swiggy", "doordash", "uber-eats", "deliveroo"]);
  if (valid.has(slug)) {
    redirect(`/stories/${slug}`);
  }
  redirect("/?stage=solar");
}
