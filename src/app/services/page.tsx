import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { servicesData } from "@/data/content";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ConsultationButton } from "@/components/ConsultationButton";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Valueforth's six core capabilities across Accounting Operations, Fractional CFO Advisory, Financial Systems, AI Automation, FP&A, and Growth Strategy.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-[#101828]/8 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087F5B]">
            Services
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-[#101828] sm:text-5xl">
            Built for the next stage of your business.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475467] sm:text-lg">
            Whether you need rock-solid monthly accounting, senior CFO
            leadership, a modernized ERP stack, or practical AI automation, our
            modular engagements adapt to your stage of growth.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {servicesData.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="rounded-full border border-[#101828]/10 bg-[#F8F9FB] px-3.5 py-1.5 text-xs font-medium text-[#475467] transition-colors hover:border-[#101828]/25 hover:text-[#101828]"
              >
                {service.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-8 px-6">
          {servicesData.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 rounded-2xl border border-[#101828]/10 bg-white p-7 sm:p-10"
            >
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#101828]/10 bg-[#F8F9FB] text-[#101828]">
                      <ServiceIcon name={service.icon} className="h-5 w-5" />
                    </div>
                    <span className="rounded-md bg-[#ECFDF5] px-2.5 py-1 text-xs font-medium text-[#087F5B]">
                      0{index + 1} · {service.category}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-2xl font-semibold text-[#101828] sm:text-[1.75rem]">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#475467] sm:text-base">
                    {service.overview}
                  </p>

                  <div className="mt-6 rounded-xl border border-[#101828]/8 bg-[#F8F9FB] p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#667085]">
                      Ideal For
                    </p>
                    <p className="mt-1.5 text-sm text-[#101828]">
                      {service.idealFor}
                    </p>
                  </div>

                  <div className="mt-6">
                    <ConsultationButton variant="outline">
                      Discuss {service.title.split(" ")[0]} Needs
                    </ConsultationButton>
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                  <div className="rounded-xl border border-[#101828]/8 bg-[#F8F9FB]/60 p-6">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#101828]">
                      Core Deliverables
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#475467]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#087F5B]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-[#101828]/8 bg-[#F8F9FB]/60 p-6">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#101828]">
                      Business Outcomes
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {service.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#475467]"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#101828]"
                            aria-hidden="true"
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        heading="Not sure which engagement fits best?"
        description="Start with a focused 30-minute conversation. We’ll help you pinpoint the highest-leverage financial and technology priorities for your next quarter."
      />
    </>
  );
}
