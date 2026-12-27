import type { ReactNode } from "react";
import Link from "next/link";
import { Source_Sans_3 } from "next/font/google";
import { IconChevronRight, IconClock } from "@tabler/icons-react";
import { formatDate } from "../../lib/formatDate";
import type { Post } from "@/lib/posts";
import { PostContents } from "./PostContents";
import { PostSearch } from "./PostSearch";

const postFont = Source_Sans_3({
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  fallback: ["Noto Sans SC", "Microsoft YaHei", "PingFang SC", "sans-serif"],
});

export function PostLayout({ post, posts, children }: { post: Post; posts: Post[]; children: ReactNode }) {
  const recentlyUpdated = [...posts].sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date)).slice(0, 5);
  const tags = [...new Set(posts.flatMap((item) => item.tags))].sort();

  return (
    <main className="mx-auto min-h-[calc(100vh-3rem)] w-full max-w-7xl px-5 pb-20 sm:px-8 lg:px-10">
      <div className="flex flex-col gap-4 border-b border-neutral-100 py-5 sm:flex-row sm:items-center sm:justify-between">
        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-sm text-secondary">
          <Link href="/" className="shrink-0 font-medium text-sky-700 hover:underline">Home</Link>
          <IconChevronRight size={15} className="shrink-0 text-neutral-400" aria-hidden="true" />
          <span aria-current="page" className="truncate">{post.title}</span>
        </nav>
        <PostSearch key={post.slug} posts={posts} />
      </div>

      <article className={`${postFont.className} grid min-w-0 gap-y-8 pt-10 sm:pt-14 xl:grid-cols-[minmax(0,1fr)_14rem] xl:gap-x-10`}>
        <header className="min-w-0 xl:col-start-1 xl:row-start-1">
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl lg:text-[2.375rem] lg:leading-tight">
            {post.title}
          </h1>
          {post.subtitle && <p className="mt-4 text-base leading-relaxed text-neutral-600 sm:text-lg">{post.subtitle}</p>}

          <div className="mt-7 flex flex-wrap items-end justify-between gap-3 border-b border-neutral-100 pb-6 text-sm text-secondary">
            <div className="space-y-1">
              <p>Posted <time dateTime={post.date} className="font-medium text-primary">{formatDate(post.date)}</time></p>
              {post.updated && post.updated !== post.date && (
                <p>Updated <time dateTime={post.updated} className="font-medium text-primary">{formatDate(post.updated)}</time></p>
              )}
              <p>By <Link href="/about" className="font-medium text-primary hover:text-sky-700">{post.author}</Link></p>
            </div>
            <p className="flex items-center gap-1.5 whitespace-nowrap">
              <IconClock size={16} aria-hidden="true" /> {post.readingTime} min read
            </p>
          </div>
        </header>

        <aside className="min-w-0 space-y-10 xl:col-start-2 xl:row-start-1 xl:row-span-2">
          <section className="hidden border-l border-neutral-200 py-1 pl-5 xl:block">
            <h2 className="mb-4 text-sm font-semibold text-primary">Recently Updated</h2>
            <ul className="space-y-3">
              {recentlyUpdated.map((item) => (
                <li key={item.slug}>
                  <Link href={`/posts/${item.slug}`} aria-current={item.slug === post.slug ? "page" : undefined} className="block break-words text-sm leading-relaxed text-secondary hover:text-sky-700">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {tags.length > 0 && (
            <section className="hidden border-l border-neutral-200 py-1 pl-5 xl:block">
              <h2 className="mb-4 text-sm font-semibold text-primary">Tags</h2>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Link key={tag} href={`/?tag=${encodeURIComponent(tag)}`} className="break-words rounded-full border border-neutral-200 px-3 py-1.5 text-xs text-secondary transition-colors hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700">
                    {tag}
                  </Link>
                ))}
              </div>
            </section>
          )}

          <PostContents key={post.slug} />
        </aside>

        <div id="post-content" className="prose prose-neutral max-w-none min-w-0 text-[15px] leading-relaxed text-neutral-700 prose-headings:scroll-mt-8 prose-headings:font-semibold prose-headings:text-neutral-900 prose-h2:mt-10 prose-h2:mb-4 prose-h2:text-[1.375rem] prose-h3:text-lg prose-p:leading-[1.8] prose-a:text-sky-700 prose-strong:text-neutral-900 prose-blockquote:border-sky-300 prose-pre:overflow-x-auto prose-img:rounded-xl prose-table:block prose-table:overflow-x-auto sm:text-base xl:col-start-1 xl:row-start-2 [&>:first-child]:mt-0">
          {children}
        </div>
      </article>
    </main>
  );
}
