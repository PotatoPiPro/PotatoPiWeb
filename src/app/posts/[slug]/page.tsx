import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostLayout } from "@/components/PostLayout";
import { getPost, getPosts } from "@/lib/posts";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getPost(slug);

  if (!entry) notFound();

  return {
    title: entry.post.title,
    description: entry.post.description,
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const entry = getPost(slug);

  if (!entry) notFound();

  const { Content, post } = entry;

  return (
    <PostLayout post={post} posts={getPosts()}>
      <Content />
    </PostLayout>
  );
}
