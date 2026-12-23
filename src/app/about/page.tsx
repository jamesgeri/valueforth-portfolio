import type { Metadata } from "next";
import { approachSteps, principlesData } from "@/data/content";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "About",
  description:
    "More than accounting. Valueforth brings finance, technology, and business strategy together to help companies operate smarter and grow with confidence.",
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-[#101828]/8 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087F5B]">
            About Valueforth
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-[#101828] sm:text-5xl">
            More than accounting. A partner in progress.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475467] sm:text-lg">
            Valueforth brings finance, technology and business strategy together
            to help companies operate smarter and grow with confidence.
          </p>
        </div>
      </section>

      {/* Firm thesis */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-semibold text-[#101828] sm:text-3xl">
                Why we built Valueforth.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-[#475467] lg:col-span-7">
              <p>
                Ambitious businesses routinely face a frustrating divide:
                traditional accounting firms record history without modernizing
                how the business actually runs, while technology consultants
                deploy tools without deep fluency in financial statements,
                margins, and capital strategy.
              </p>
              <p>
                Valueforth was founded to close that gap. We operate at the
                intersection of <strong className="text-[#101828]">Finance</strong>,{" "}
                <strong className="text-[#101828]">Technology</strong>, and{" "}
                <strong className="text-[#101828]">Growth</strong>—giving founders
                and executives clean financial operations, connected modern
                systems, practical AI workflows, and executive strategic
                guidance under one roof.
              </p>
            </div>
          </div>

          {/* Operating Principles */}
          <div className="mt-20">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087F5B]">
              Operating Principles
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-[#101828] sm:text-3xl">
              How we work with leadership teams.
            </h2>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {principlesData.map((principle, idx) => (
                <div
                  key={principle.title}
                  className="rounded-2xl border border-[#101828]/8 bg-white p-7"
                >
                  <span className="font-display text-xs font-semibold text-[#087F5B] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#101828]">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership placeholder slot ready for real founder bio */}
          <div className="mt-20 rounded-2xl border border-[#101828]/10 bg-white p-8 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-dashed border-[#101828]/20 bg-[#F8F9FB] p-6 text-center">
                  <div>
                    <p className="font-display text-sm font-semibold text-[#101828]">
                      Leadership Profile
                    </p>
                    <p className="mt-1 text-xs text-[#667085]">
                      Add founder portrait or team overview here
                    </p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087F5B]">
                  Leadership
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#101828]">
                  Senior expertise, directly on your team.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475467] sm:text-base">
                  Every Valueforth engagement is led by experienced finance and
                  systems advisors—never handed off to junior generalists.
                  Replace this section with your founder bio, credentials (such
                  as CPA, CFA, or prior operating/CFO background), and LinkedIn
                  link before launch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach summary */}
      <section className="border-t border-[#101828]/8 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087F5B]">
            Our Approach
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-[#101828] sm:text-3xl">
            Clarity today. Growth tomorrow.
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {approachSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-[#101828]/8 bg-[#F8F9FB] p-5"
              >
                <span className="font-display text-xs font-semibold text-[#087F5B] tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#101828]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#667085]">
                  {step.shortDescription}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
