import type { ComponentType } from "react";
import HelloWorld from "@/content/posts/Hello-World.mdx";

export type Post = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  date: string;
  updated?: string;
  author: string;
  readingTime: number;
  image: string;
  tags: string[];
};

const entries: { post: Post; Content: ComponentType }[] = [
  {
    post: {
      slug: "Hello-World",
      title: "Hello World!",
      subtitle: "Welcome to my website!",
      description: "First blog of mine, and Welcome to my website!",
      date: "2026-10-04",
      author: "PotatoPi",
      readingTime: 1,
      image: "/images/Hi.png",
      tags: ["Website"],
    },
    Content: HelloWorld,
  },
];

export function getPosts(): Post[] {
  return entries.map(({ post }) => post).sort(
    (a, b) => b.date.localeCompare(a.date),
  );
}

export function getPost(slug: string) {
  return entries.find(({ post }) => post.slug === slug);
}
