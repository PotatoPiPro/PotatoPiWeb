"use client";

import { useEffect, useState } from "react";

type Section = { id: string; title: string; level: number };

export function PostContents() {
  const [sections, setSections] = useState<Section[]>([]);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const content = document.getElementById("post-content");
    if (!content) return;

    const headings = Array.from(content.querySelectorAll<HTMLHeadingElement>("h2, h3, h4"));
    const usedIds = new Set<string>();

    const items = headings.map((heading) => {
      const title = heading.textContent?.trim() || "Section";
      const base = heading.id || title.toLowerCase().replace(/[^\p{L}\p{N}\p{M}]+/gu, "-").replace(/^-|-$/g, "") || "section";
      let id = base;
      let suffix = 2;
      while (usedIds.has(id)) id = `${base}-${suffix++}`;
      usedIds.add(id);
      heading.id = id;
      return { id, title, level: Number(heading.tagName[1]) };
    });

    const updateActive = () => {
      let current = headings[0];
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top > 120) break;
        current = heading;
      }
      setActiveId(current?.id ?? "");
    };

    const frame = requestAnimationFrame(() => {
      setSections(items);
      const linkedHeading = headings.find((heading) =>
        window.location.hash === `#${encodeURIComponent(heading.id)}`,
      );
      linkedHeading?.scrollIntoView();
      updateActive();
    });

    document.addEventListener("scroll", updateActive, true);
    window.addEventListener("resize", updateActive);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("scroll", updateActive, true);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  if (!sections.length) return null;

  return (
    <nav aria-label="Table of contents" className="rounded-xl border border-neutral-200 bg-neutral-50/60 p-4 xl:rounded-none xl:border-y-0 xl:border-r-0 xl:bg-transparent xl:py-1 xl:pl-5 xl:pr-0">
      <h2 className="mb-3 text-sm font-semibold text-primary">Contents</h2>
      <ul className="space-y-1">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${encodeURIComponent(section.id)}`}
              aria-current={activeId === section.id ? "location" : undefined}
              style={{ paddingLeft: `${(section.level - 2) * 12 + 10}px` }}
              className={`block break-words border-l-2 py-1.5 text-sm transition-colors ${
                activeId === section.id
                  ? "border-sky-600 font-medium text-sky-700"
                  : "border-transparent text-secondary hover:text-primary"
              }`}
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
