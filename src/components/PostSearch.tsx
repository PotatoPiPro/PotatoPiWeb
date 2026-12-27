"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconSearch } from "@tabler/icons-react";
import type { Post } from "@/lib/posts";

export function PostSearch({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const term = query.trim().toLowerCase();
  const results = term
    ? posts.filter((post) =>
        [post.title, post.description, post.subtitle, ...post.tags]
          .join(" ")
          .toLowerCase()
          .includes(term),
      ).slice(0, 6)
    : [];

  return (
    <div className="relative w-full sm:w-60">
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          if (results[0]) {
            router.push(`/posts/${results[0].slug}`);
            setQuery("");
          }
        }}
      >
        <label className="flex items-center gap-2 rounded-full border border-neutral-200 px-3 py-2 text-secondary focus-within:border-sky-400">
          <IconSearch size={17} aria-hidden="true" />
          <input
            type="search"
            aria-label="Search posts"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setQuery("");
            }}
            placeholder="Search posts..."
            className="min-w-0 flex-1 bg-transparent text-sm text-primary outline-none"
          />
        </label>
      </form>

      {term && (
        <div className="absolute right-0 top-full z-20 mt-2 w-full min-w-60 rounded-xl border border-neutral-200 bg-white p-2 shadow-lg">
          {results.length ? (
            <ul>
              {results.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/posts/${post.slug}`}
                    onClick={() => setQuery("")}
                    className="block rounded-lg px-3 py-2 text-sm text-primary hover:bg-sky-50 hover:text-sky-700"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p role="status" className="px-3 py-2 text-sm text-secondary">
              No matching posts.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
