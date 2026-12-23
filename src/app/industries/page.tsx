import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { industriesData } from "@/data/content";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Financial advisory, systems implementation, and automation tailored for e-commerce, SaaS, startups, professional services, and SMBs.",
};

export default function IndustriesPage() {
  return (
    <>
      <section className="border-b border-[#101828]/8 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087F5B]">
            Industries
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-[#101828] sm:text-5xl">
            Deep operating context across modern business models.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475467] sm:text-lg">
            Every business model has its own financial mechanics—from inventory
            working capital in e-commerce to deferred revenue in SaaS and
            utilization margins in professional services.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-6 px-6">
          {industriesData.map((industry, index) => (
            <article
              key={industry.id}
              id={industry.id}
              className="scroll-mt-24 rounded-2xl border border-[#101828]/10 bg-white p-7 sm:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-xs font-semibold text-[#087F5B] tabular-nums">
                      0{index + 1}
                    </span>
                    <span className="rounded-md bg-[#F8F9FB] px-2.5 py-1 text-xs font-medium text-[#475467]">
                      {industry.tag}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-semibold text-[#101828]">
                    {industry.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#475467] sm:text-base">
                    {industry.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {industry.focusMetrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-full border border-[#087F5B]/20 bg-[#ECFDF5]/60 px-3 py-1 text-xs font-medium text-[#087F5B]"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                  <div className="rounded-xl border border-[#101828]/8 bg-[#F8F9FB]/70 p-6">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#101828]">
                      Common Challenges
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {industry.challenges.map((challenge) => (
                        <li
                          key={challenge}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#475467]"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#667085]"
                            aria-hidden="true"
                          />
                          <span>{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-[#101828]/8 bg-[#F8F9FB]/70 p-6">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#101828]">
                      How Valueforth Helps
                    </h3>
                    <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-[#475467]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#087F5B]"
                        aria-hidden="true"
                      />
                      <span>{industry.howWeHelp}</span>
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
