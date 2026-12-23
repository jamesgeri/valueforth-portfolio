import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { approachSteps, industriesData, servicesData } from "@/data/content";
import { getAllInsights } from "@/lib/insights";
import { HeroVisual } from "@/components/HeroVisual";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ConsultationButton } from "@/components/ConsultationButton";
import { CtaBand } from "@/components/CtaBand";

export default function HomePage() {
  const recentInsights = getAllInsights().slice(0, 3);

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#101828]/8 bg-[#F8F9FB]">
        <div
          aria-hidden="true"
          className="bg-vf-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,white_60%,transparent)]"
        />
        <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-16 sm:pb-28 sm:pt-24 lg:pt-28">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#101828]/10 bg-white px-3.5 py-1.5 text-xs font-medium text-[#475467] shadow-2xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#087F5B]" />
                <span>Finance</span>
                <span className="text-[#101828]/25">·</span>
                <span>Technology</span>
                <span className="text-[#101828]/25">·</span>
                <span>Growth</span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-[#101828] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
                Move your business forward.
              </h1>

              <p className="mt-5 font-display text-lg font-medium text-[#101828]/90 sm:text-xl">
                Financial expertise. Intelligent technology. Sustainable growth.
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#475467] sm:text-[1.0625rem]">
                Valueforth helps businesses build stronger financial foundations,
                modernize their operations and make smarter decisions.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <ConsultationButton variant="primary" className="px-6 py-3.5">
                  Schedule a Consultation
                </ConsultationButton>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#101828]/14 bg-white px-5 py-3.5 text-sm font-medium text-[#101828] transition-colors hover:border-[#101828]/25 hover:bg-[#F8F9FB]"
                >
                  Explore Our Services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES SECTION */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087F5B]">
                Services
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#101828] sm:text-4xl">
                Built for the next stage of your business.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#101828] transition-colors hover:text-[#087F5B]"
            >
              View full capabilities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service) => (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#101828]/8 bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#101828]/18 hover:shadow-[0_14px_34px_-18px_rgba(16,24,40,0.16)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#101828]/8 bg-[#F8F9FB] text-[#101828] transition-colors group-hover:border-[#087F5B]/25 group-hover:bg-[#ECFDF5] group-hover:text-[#087F5B]">
                      <ServiceIcon name={service.icon} className="h-5 w-5" />
                    </div>
                    <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#667085]">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-lg font-semibold text-[#101828]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-1 text-xs font-medium text-[#101828] transition-colors group-hover:text-[#087F5B]">
                  <span>Learn more</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR APPROACH SECTION */}
      <section className="border-y border-[#101828]/8 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087F5B]">
              Our Approach
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#101828] sm:text-4xl">
              Clarity today. Growth tomorrow.
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-[#667085]">
              A disciplined four-step operating cadence that connects financial
              rigor with modern systems—without disrupting your team.
            </p>
          </div>

          <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Subtle connecting rule on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-6 right-6 top-6 hidden h-px bg-gradient-to-r from-[#101828]/15 via-[#087F5B]/35 to-[#101828]/15 lg:block"
            />

            {approachSteps.map((step) => (
              <div
                key={step.number}
                className="relative flex flex-col rounded-2xl border border-[#101828]/8 bg-[#F8F9FB]/70 p-6"
              >
                <div className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#101828]/10 bg-white font-display text-sm font-semibold text-[#101828] shadow-2xs tabular-nums">
                  {step.number}
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-[#101828]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[#475467]">
                  {step.shortDescription}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#667085]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INDUSTRIES SECTION */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087F5B]">
                Industries
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#101828] sm:text-4xl">
                Tailored to how modern businesses operate.
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#101828] transition-colors hover:text-[#087F5B]"
            >
              Explore industry expertise
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-6">
            {industriesData.map((industry, index) => {
              const spanClass = index < 2 ? "md:col-span-3" : "md:col-span-2";
              return (
                <Link
                  key={industry.id}
                  href={`/industries#${industry.id}`}
                  className={`group flex flex-col justify-between rounded-2xl border border-[#101828]/8 bg-white p-6 transition-all hover:border-[#101828]/18 hover:shadow-sm ${spanClass}`}
                >
                  <div>
                    <span className="inline-block rounded-md bg-[#F8F9FB] px-2.5 py-1 text-[11px] font-medium text-[#475467]">
                      {industry.tag}
                    </span>
                    <h3 className="mt-4 font-display text-lg font-semibold text-[#101828] transition-colors group-hover:text-[#087F5B]">
                      {industry.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                      {industry.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#101828]/6 pt-4">
                    {industry.focusMetrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-full border border-[#101828]/8 px-2.5 py-0.5 text-[11px] text-[#475467]"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. ABOUT SECTION */}
      <section className="border-y border-[#101828]/8 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087F5B]">
                About Valueforth
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#101828] sm:text-4xl">
                More than accounting. A partner in progress.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#475467] sm:text-lg">
                Valueforth brings finance, technology and business strategy
                together to help companies operate smarter and grow with
                confidence.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#667085]">
                Traditional firms look in the rearview mirror. Software vendors
                sell tools without financial context. We bridge both—combining
                executive financial judgment with modern systems and practical
                automation.
              </p>

              <div className="mt-7">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#101828] transition-colors hover:text-[#087F5B]"
                >
                  Learn more about our firm
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Abstract architectural three-pillar card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#101828]/10 bg-[#F8F9FB] p-6 sm:p-8">
                <div className="space-y-4">
                  {[
                    {
                      pillar: "Finance",
                      subtitle: "Institutional rigor & decision clarity",
                      points: [
                        "Audit-ready operations & clean closes",
                        "Executive forecasting & cash discipline",
                      ],
                    },
                    {
                      pillar: "Technology",
                      subtitle: "Modern stack & pragmatic AI automation",
                      points: [
                        "Connected ERP, billing, and spend platforms",
                        "Automated workflows with clear controls",
                      ],
                    },
                    {
                      pillar: "Growth",
                      subtitle: "Scalable infrastructure built to compound",
                      points: [
                        "Unit economics & profitability intelligence",
                        "Strategic support through key milestones",
                      ],
                    },
                  ].map((item, idx) => (
                    <div
                      key={item.pillar}
                      className="rounded-xl border border-[#101828]/8 bg-white p-5"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="font-display text-base font-semibold text-[#101828]">
                            {item.pillar}
                          </p>
                          <p className="text-xs text-[#667085]">
                            {item.subtitle}
                          </p>
                        </div>
                        <span className="font-display text-xs font-semibold text-[#087F5B] tabular-nums">
                          0{idx + 1}
                        </span>
                      </div>
                      <ul className="mt-3.5 grid gap-2 sm:grid-cols-2">
                        {item.points.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2 text-xs text-[#475467]"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#087F5B]"
                              aria-hidden="true"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LATEST INSIGHTS PREVIEW */}
      {recentInsights.length > 0 && (
        <section className="pt-20 sm:pt-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087F5B]">
                  Insights
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#101828] sm:text-3xl">
                  Perspectives on modern finance & technology.
                </h2>
              </div>
              <Link
                href="/insights"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#101828] transition-colors hover:text-[#087F5B]"
              >
                All insights
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {recentInsights.map((post) => (
                <Link
                  key={post.slug}
                  href={`/insights/${post.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#101828]/8 bg-white p-6 transition-all hover:border-[#101828]/18 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#667085]">
                      <span className="font-medium text-[#087F5B]">
                        {post.category}
                      </span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-[#101828] transition-colors group-hover:text-[#087F5B]">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
                      {post.excerpt}
                    </p>
                  </div>
                  <p className="mt-5 text-xs font-medium text-[#475467]">
                    {post.formattedDate}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. FINAL CALL TO ACTION */}
      <CtaBand />
    </>
  );
}
