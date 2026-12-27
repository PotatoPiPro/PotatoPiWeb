import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Paragraph } from "@/components/Paragraph";
import { Metadata } from "next";
import Image from "next/image";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "About | PotatoPi",
  description:
    "An idealist, maybe only today.",
};

export default function AboutPage() {
  return (
    <Container>
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:justify-between sm:gap-8">
        <div className="min-w-0 flex-1">
          <span className="text-4xl">👋</span>

          <Heading className="font-black">
            Paishuo Zhang
          </Heading>

          <span className="text-secondary text-xs whitespace-nowrap">
            Last Updated: Nov 21, 2026
          </span>

          <Paragraph className="max-w-xl mt-4">
            I&apos;m now a junior majoring in Remote Sensing at Lanzhou Jiaotong University,
            working on image processing and machine learning.
          </Paragraph>
        </div>

        <Image
          src="/images/Homepage-photo.png"
          alt="Paishuo Zhang"
          width={1132}
          height={1389}
          sizes="(min-width: 640px) 192px, 160px"
          className="h-auto w-40 shrink-0 self-center rounded-xl sm:w-48 sm:self-start"
        />
      </div>

      <About />
    </Container>
  );
}
