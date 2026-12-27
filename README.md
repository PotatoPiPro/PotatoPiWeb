## Sidefolio - Portfolio website template

As seen on [Aceternity UI](https://ui.aceternity.com/templtes/sidefolio)

## Built with
- Next.js
- Tailwindcss
- Framer motion
- MDX

Checkout all the templates at [Aceternity UI](https://ui.aceternity.com/templates)

## Publishing a post

1. Write the article in `src/content/posts/<slug>.mdx`. Start the body at `##` and use `###` for subsections. Headings automatically appear in the article's contents navigation.
2. Import the MDX file in `src/lib/posts.ts` and add its metadata and `Content` component to `entries`. Use a unique slug and dates in `YYYY-MM-DD` format. Set the reading time in minutes, thumbnail path, and tags there.
3. The post is available at `/posts/<slug>` and appears automatically on the home page, in post search, and in the recent-post and tag lists. All posts use the same `PostLayout` component.
