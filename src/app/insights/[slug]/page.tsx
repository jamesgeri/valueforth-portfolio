import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getInsightBySlug, getInsightSlugs } from "@/lib/insights";
import { CtaBand } from "@/components/CtaBand";

export function generateStaticParams() {
  return getInsightSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getInsightBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
    },
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getInsightBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <article className="py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#667085] transition-colors hover:text-[#101828]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Insights
          </Link>

          <header className="mt-8 border-b border-[#101828]/8 pb-8">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-md bg-[#ECFDF5] px-2.5 py-1 font-medium text-[#087F5B]">
                {post.category}
              </span>
              <span className="text-[#667085]">{post.formattedDate}</span>
              <span className="text-[#101828]/20" aria-hidden="true">
                ·
              </span>
              <span className="text-[#667085]">{post.readTime}</span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight text-[#101828] sm:text-4xl sm:leading-[1.15]">
              {post.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#475467] sm:text-lg">
              {post.excerpt}
            </p>

            <p className="mt-5 text-xs font-medium text-[#667085]">
              By <span className="text-[#101828]">{post.author}</span>
            </p>
          </header>

          <div
            className="vf-prose mt-10"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
        </div>
      </article>

      <CtaBand
        heading="Putting these ideas into practice?"
        description="Schedule a consultation with Valueforth to evaluate your financial systems, reporting cadence, and automation roadmap."
      />
    </>
  );
}
