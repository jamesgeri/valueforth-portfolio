"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useBooking } from "./BookingProvider";

interface CtaBandProps {
  heading?: string;
  description?: string;
  buttonLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export function CtaBand({
  heading = "Your next stage starts here.",
  description = "Let’s build a stronger, smarter and more scalable business.",
  buttonLabel = "Schedule a Consultation",
  secondaryHref,
  secondaryLabel,
}: CtaBandProps) {
  const { openBooking } = useBooking();

  return (
    <section className="px-6 py-20 sm:py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#101828] px-8 py-14 text-white shadow-[0_24px_64px_-24px_rgba(16,24,40,0.45)] sm:px-14 sm:py-20">
        {/* Subtle architectural grid & muted emerald glow */}
        <div
          aria-hidden="true"
          className="bg-vf-grid-dark pointer-events-none absolute inset-0 opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#087F5B]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#087F5B]/15 blur-3xl"
        />

        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EE7B7]">
              Finance · Technology · Growth
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openBooking}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#087F5B] px-6 py-3.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#066347] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {buttonLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            {secondaryHref && secondaryLabel && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center gap-2 rounded-lg border border-white/18 bg-white/5 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
