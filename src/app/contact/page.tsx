import type { Metadata } from "next";
import { Calendar, CheckCircle2, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/components/ContactForm";
import { ConsultationButton } from "@/components/ConsultationButton";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Schedule a consultation or send a message to Valueforth to discuss financial advisory, systems implementation, or business automation.",
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-[#101828]/8 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087F5B]">
            Contact
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-[#101828] sm:text-5xl">
            Let’s build a stronger, smarter and more scalable business.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475467] sm:text-lg">
            Schedule a 30-minute executive discovery call directly, or send us a
            note with a bit of context on your company and goals.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left column: Consultation Booking Card + Direct Contact */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[#101828]/10 bg-[#101828] p-7 text-white">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#6EE7B7]">
                  <Calendar className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-5 font-display text-xl font-semibold">
                  {siteConfig.booking.sessionTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  The fastest way to see if Valueforth is the right fit for your
                  business.
                </p>

                <ul className="mt-5 space-y-2.5">
                  {siteConfig.booking.sessionDetails.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-white/80"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#6EE7B7]"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <ConsultationButton variant="emerald" className="w-full">
                    Schedule a Consultation
                  </ConsultationButton>
                </div>
              </div>

              <div className="rounded-2xl border border-[#101828]/8 bg-white p-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#101828]">
                  Direct Details
                </h3>
                <ul className="mt-4 space-y-3.5 text-sm text-[#475467]">
                  <li className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#087F5B]" aria-hidden="true" />
                    <a
                      href={`mailto:${siteConfig.contactEmail}`}
                      className="font-medium text-[#101828] hover:text-[#087F5B]"
                    >
                      {siteConfig.contactEmail}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-[#667085]" aria-hidden="true" />
                    <span>{siteConfig.location}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right column: Native-validated Web3Forms Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
