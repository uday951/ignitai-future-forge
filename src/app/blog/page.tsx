import React from "react";
import Link from "@/components/Link";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { blogPosts } from "@/data/blog";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Journal: Notes on Websites, SEO and Design",
  description:
    "Articles by the Ignivance founders on website costs in India, technical SEO for local businesses, Next.js and design.",
  path: "/blog",
});

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export default function BlogIndexPage() {
  const posts = [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const [latest, ...older] = posts;

  return (
    <>
    <PageHero
      image="page-services"
      wash="canopy"
      eyebrow="Journal"
      title="Notes From the *Studio*."
      intro="Practical notes for business owners on what a website costs, how search works and what to ask an agency."
      compact
      crumbs={[
        { name: "Home", item: "/" },
        { name: "Journal", item: "/blog" },
      ]}
    />
    <div className="wrap pb-[var(--space-section)] pt-6">

      {/* Latest article gets the room; the archive reads like a table of contents */}
      <article className="mt-16 grid gap-6 border-t-2 border-deep pt-8 md:grid-cols-12">
        <p className="t-label md:col-span-3">
          Latest · <time dateTime={latest.publishedAt}>{fmt(latest.publishedAt)}</time>
        </p>
        <div className="md:col-span-9">
          <h2 className="t-h2 max-w-[24ch]">
            <Link href={`/blog/${latest.slug}`} className="hit hover:underline hover:decoration-1 hover:underline-offset-8">
              {latest.title}
            </Link>
          </h2>
          <p className="t-lead mt-5 max-w-prose">{latest.excerpt}</p>
          <p className="mt-5 text-[0.9375rem] text-ink-3">
            {latest.author.name} · {latest.readingTime}
          </p>
        </div>
      </article>

      <h2 className="t-label mt-24">Earlier articles</h2>
      <ol className="mt-4 border-t border-line">
        {older.map((post) => (
          <li key={post.slug} className="border-b border-line">
            <Link href={`/blog/${post.slug}`} className="group grid gap-2 py-7 md:grid-cols-12 md:gap-6">
              <time dateTime={post.publishedAt} className="text-[0.9375rem] text-ink-3 md:col-span-3">
                {fmt(post.publishedAt)}
              </time>
              <span className="md:col-span-7">
                <span className="block text-[1.25rem] font-semibold leading-snug group-hover:underline group-hover:underline-offset-4">
                  {post.title}
                </span>
                <span className="t-small mt-2 block">{post.excerpt}</span>
              </span>
              <span className="text-[0.9375rem] text-ink-3 md:col-span-2 md:text-right">{post.category}</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
    </>
  );
}
