import { notFound } from "next/navigation";
import { posts } from "@/data/journal";
import EmailExporter from "@/components/studio/EmailExporter";

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function EmailStudioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return <EmailExporter post={post} />;
}
