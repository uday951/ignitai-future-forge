import React from "react";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { blogPosts } from "@/data/blog";
import { PageHero } from "@/components/layout/PageHero";
import { constructMetadata, getArticleJsonLd } from "@/lib/seo";
import { getRelatedForBlog } from "@/lib/internal-links";
import { renderMarkdown } from "@/lib/markdown";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};
  return constructMetadata({
    title: post.seoTitle ?? post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    keywords: [post.primaryKeyword, ...post.secondaryKeywords],
    ogType: "article",
    publishedTime: post.publishedAt,
    authors: [post.author.name],
  });
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const { relatedService, relatedProject, otherPosts } = getRelatedForBlog(post.slug);
  const date = new Date(post.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  return (
    <article className="pb-[var(--space-section)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getArticleJsonLd(post)) }} />

      <PageHero
        image="page-services"
        wash="canopy"
        eyebrow={post.category}
        title={post.title}
        intro={post.excerpt}
        compact
        crumbs={[
          { name: "Home", item: "/" },
          { name: "Journal", item: "/blog" },
          { name: post.title, item: `/blog/${post.slug}` },
        ]}
      />
      <p className="wrap mt-10 text-center text-[0.9375rem] text-ink-2">
        By <span className="text-ink">{post.author.name}</span>, {post.author.role}
        <span className="mx-2 text-ink-3" aria-hidden="true">·</span>
        <time dateTime={post.publishedAt}>{date}</time>
        <span className="mx-2 text-ink-3" aria-hidden="true">·</span>
        {post.readingTime}
      </p>

      <div className="wrap">
        <div className="article mx-auto mt-12 max-w-[40rem]">{renderMarkdown(post.content)}</div>

        <aside aria-label="Related" className="mx-auto mt-20 max-w-[46rem] border-t-2 border-deep pt-8">
          {relatedService && (
            <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <p className="t-label">Related service</p>
                <p className="t-h3 mt-2">{relatedService.title}</p>
                <p className="t-small mt-2">{relatedService.summary}</p>
              </div>
              <Link href={`/services/${relatedService.slug}`} className="btn btn-secondary">
                See scope and pricing
              </Link>
            </div>
          )}
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {relatedProject && (
              <div>
                <p className="t-label">Related project</p>
                <Link href={`/projects/${relatedProject.slug}`} className="link-quiet mt-2 inline-block text-[1.0625rem]">
                  {relatedProject.clientName}
                </Link>
              </div>
            )}
            <div>
              <p className="t-label">Keep reading</p>
              <ul className="mt-2 space-y-2">
                {otherPosts.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`} className="link-quiet text-[1.0625rem]">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
