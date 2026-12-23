"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Logo } from "./Logo";
import { useBooking } from "./BookingProvider";

export function Navbar() {
  const pathname = usePathname();
  const { openBooking } = useBooking();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    const cleanPath = pathname.replace(/\/$/, "") || "/";
    const cleanHref = href.replace(/\/$/, "") || "/";
    if (cleanHref === "/") return cleanPath === "/";
    return cleanPath === cleanHref || cleanPath.startsWith(`${cleanHref}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#101828]/8 bg-[#F8F9FB]/85 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#101828]"
          aria-label="Valueforth Home"
        >
          <Logo />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {siteConfig.nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#101828]/[0.05] text-[#101828]"
                    : "text-[#475467] hover:bg-[#101828]/[0.03] hover:text-[#101828]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={openBooking}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#101828] px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-all hover:bg-[#1D2939] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101828]"
          >
            Let’s Talk
            <ArrowUpRight className="h-4 w-4 text-white/75" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#101828]/10 bg-white text-[#101828] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#101828]/8 bg-white px-6 pb-6 pt-4 shadow-lg md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {siteConfig.nav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                    active
                      ? "bg-[#F8F9FB] text-[#101828]"
                      : "text-[#475467] hover:bg-[#F8F9FB] hover:text-[#101828]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 border-t border-[#101828]/8 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openBooking();
              }}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#101828] px-4 py-3 text-sm font-medium text-white"
            >
              Let’s Talk
              <ArrowUpRight className="h-4 w-4 text-white/75" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
