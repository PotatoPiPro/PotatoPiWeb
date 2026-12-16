import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Paragraph } from "@/components/Paragraph";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Passages | PotatoPi",
  description: "The boundary of the language, is the boundary of the world.",
};

const collections = [
  {
    title: "记忆——写在大三始 (2026.10)",
    href: "/pdfs/记忆——写在大三始.pdf",
    description: "不称职的电磁辐射家。",
  },
  {
    title: "细节与勇气——乙巳年末回顾 (2026.02)",
    href: "/pdfs/细节与勇气——乙巳年末回顾.pdf",
    description: "湖海江山。",
  },
  {
    title: "向边界去——写在大二始 (2025.09)",
    href: "/pdfs/向边界去——写在大二始.pdf",
    description: "No More Freshman.",
  },
  {
    title: "独立三边静——高中后记 (2024.09)",
    href: "/pdfs/独立三边静 —— 高考后记.pdf",
    description: "高中回忆。",
  },
];

const highlights = [
  {
    title: "好的，坏的，我们的足球——写在新泽西前 (2026.07)",
    href: "/pdfs/我们的足球 ——写在新泽西前.pdf",
    description: "To Let a Good Thing Die.",
  },
];

export default function Blog() {
  return (
    <Container>
      <span className="text-4xl">📝</span>

      <Heading className="font-black pb-4">
        Passages
      </Heading>

      <Paragraph className="max-w-xl">
        写的一些文字，大多关于生活记录。有想过文笔或者理解是否太幼稚，不过既然是自己的真实想法，于是就都完整放上来了。希望你读的开心！
      </Paragraph>

      {/* Epigraph */}
      <blockquote className="max-w-2xl mt-5 mb-8 font-serif italic text-secondary">
        <div className="relative pl-5 pr-5 pt-5 pb-5">
         
          {/* 引文 */}
          <p className="text-[15px] leading-7">
            “ The horror of that moment, ” the King went on,
            “ I shall never, never forget. ”
            <br />
            “ You will, though, ” the Queen said,
            “ if you don’t make a memorandum of it. ”
          </p>

        </div>

        <p className="text-sm text-right mt-3">
          — Lewis Carroll,  <span>Through the Looking-Glass</span>
        </p>
      </blockquote>

      {/* Summary */}
      <section className="mt-8">
        <Heading
          as="h2"
          className="font-black text-xl md:text-xl lg:text-xl"
        >
          Summary
        </Heading>

        <div className="mt-6 space-y-7">
          {collections.map((passage) => (
            <div key={passage.title}>
              <a
                href={passage.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-900 hover:underline underline-offset-4"
              >
                {passage.title}
              </a>

              <p className="text-secondary text-sm mt-2">
                {passage.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Thoughts */}
      <section className="mt-14">
        <Heading
          as="h2"
          className="font-black text-xl md:text-xl lg:text-xl"
        >
          Thoughts
        </Heading>

        <div className="mt-6 space-y-7">
          {highlights.map((passage) => (
            <div key={passage.title}>
              <a
                href= {passage.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-900 hover:underline underline-offset-4"
              >
                {passage.title}
              </a>

              <p className="text-secondary text-sm mt-2">
                {passage.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
}