import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllInsights } from "@/lib/insights";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical frameworks and essays from Valueforth on financial operations, fractional CFO leadership, ERP systems, and AI business automation.",
};

export default function InsightsPage() {
  const posts = getAllInsights();

  return (
    <>
      <section className="border-b border-[#101828]/8 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087F5B]">
            Insights
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-[#101828] sm:text-5xl">
            Perspectives on finance, systems, and sustainable growth.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475467] sm:text-lg">
            Actionable guides for founders, CEOs, and finance leaders modernizing
            their operations.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between rounded-2xl border border-[#101828]/10 bg-white p-7 transition-all hover:-translate-y-0.5 hover:border-[#101828]/20 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-md bg-[#ECFDF5] px-2.5 py-1 font-medium text-[#087F5B]">
                      {post.category}
                    </span>
                    <span className="text-[#667085]">{post.readTime}</span>
                  </div>

                  <h2 className="mt-5 font-display text-xl font-semibold leading-snug text-[#101828] transition-colors group-hover:text-[#087F5B]">
                    <Link href={`/insights/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#667085]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#101828]/8 pt-4 text-xs">
                  <span className="text-[#667085]">{post.formattedDate}</span>
                  <Link
                    href={`/insights/${post.slug}`}
                    className="inline-flex items-center gap-1 font-medium text-[#101828] transition-colors group-hover:text-[#087F5B]"
                  >
                    Read article
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Want tailored advice for your business?"
        description="Book a 30-minute consultation to discuss how these frameworks apply to your financial operations and growth roadmap."
      />
    </>
  );
}
