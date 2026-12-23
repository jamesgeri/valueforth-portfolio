"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Logo } from "./Logo";
import { useBooking } from "./BookingProvider";

export function Footer() {
  const { openBooking } = useBooking();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#101828]/8 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <Link href="/" aria-label="Valueforth Home">
              <Logo />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#667085]">
              Financial advisory and technology consulting built to help modern
              businesses strengthen financial performance, streamline
              operations, and grow sustainably.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs font-medium tracking-wide text-[#475467]">
              <span>Finance</span>
              <span className="h-1 w-1 rounded-full bg-[#087F5B]" aria-hidden="true" />
              <span>Technology</span>
              <span className="h-1 w-1 rounded-full bg-[#087F5B]" aria-hidden="true" />
              <span>Growth</span>
            </div>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#101828]">
              Company
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#667085]">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#101828]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services column */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#101828]">
              Capabilities
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#667085]">
              <li>
                <Link
                  href="/services#accounting-financial-operations"
                  className="transition-colors hover:text-[#101828]"
                >
                  Accounting & Financial Ops
                </Link>
              </li>
              <li>
                <Link
                  href="/services#fractional-cfo-advisory"
                  className="transition-colors hover:text-[#101828]"
                >
                  Fractional CFO & Advisory
                </Link>
              </li>
              <li>
                <Link
                  href="/services#financial-systems-implementation"
                  className="transition-colors hover:text-[#101828]"
                >
                  Financial Systems & ERP
                </Link>
              </li>
              <li>
                <Link
                  href="/services#ai-business-automation"
                  className="transition-colors hover:text-[#101828]"
                >
                  AI & Business Automation
                </Link>
              </li>
              <li>
                <Link
                  href="/services#financial-planning-analysis"
                  className="transition-colors hover:text-[#101828]"
                >
                  FP&A & Performance Dashboards
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect column */}
          <div className="md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#101828]">
              Connect
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#667085]">
              <li>
                <button
                  type="button"
                  onClick={openBooking}
                  className="inline-flex cursor-pointer items-center gap-1 font-medium text-[#087F5B] transition-colors hover:text-[#066347]"
                >
                  Schedule a Call
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="transition-colors hover:text-[#101828]"
                >
                  {siteConfig.contactEmail}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#101828]"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#101828]/8 pt-6 text-xs text-[#667085] sm:flex-row sm:items-center">
          <p>© {currentYear} {siteConfig.name}. All rights reserved.</p>
          <p>{siteConfig.location}</p>
        </div>
      </div>
    </footer>
  );
}
