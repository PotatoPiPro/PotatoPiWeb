import Image from "next/image";
import Link from "next/link";
import { Heading } from "@/components/Heading";
import { getPosts } from "@/lib/posts";

export default function Home({ tag }: { tag?: string }) {
  const posts = getPosts().filter((post) => !tag || post.tags.includes(tag));

  return (
    <div className="max-w-4xl">
      <span className="text-4xl">🌏</span>
      <Heading className="font-black mb-10">
        {" "}
        Home
      </Heading>

      {tag && (
        <div className="mb-4 flex items-center justify-between gap-4 text-sm text-secondary">
          <p>Posts tagged <span className="font-medium text-primary">{tag}</span></p>
          <Link href="/" className="text-sky-700 hover:underline">Show all posts</Link>
        </div>
      )}

      <div className="mt-8 space-y-8">
        {posts.length === 0 && <p className="text-sm text-secondary">No posts found.</p>}
        {posts.map((post) => (
          <Link
                key={post.slug}
                href={`/posts/${post.slug}`}
                className="group block"
>
            <article
                className="
                flex flex-col sm:flex-row gap-6
                p-5
                rounded-xl
                border border-neutral-200
                bg-white
                transition-all duration-300
                hover:scale-[1.02]
                hover:shadow-lg
                hover:border-neutral-300
                "
            >

              {/* 图片 */}
              <div className="relative w-full sm:w-48 h-32 flex-shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              {/* 文字 */}
              <div className="flex flex-col justify-center">
                <p className="text-secondary text-xs">
                  {post.date.split("-").join(" .")}
                </p>

                <h2 className="mt-2 text-xl font-bold text-primary group-hover:text-blue-600 transition">
                  {post.title}
                </h2>

                <p className="mt-2 text-secondary text-sm leading-7 max-w-xl">
                  {post.description}
                </p>
              </div>

            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}
