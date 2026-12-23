"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useBooking } from "./BookingProvider";

export function ConsultationButton({
  children = "Schedule a Consultation",
  variant = "primary",
  className = "",
}: {
  children?: React.ReactNode;
  variant?: "primary" | "emerald" | "outline";
  className?: string;
}) {
  const { openBooking } = useBooking();

  const variantClasses =
    variant === "emerald"
      ? "bg-[#087F5B] text-white hover:bg-[#066347] focus-visible:outline-[#087F5B]"
      : variant === "outline"
        ? "border border-[#101828]/16 bg-white text-[#101828] hover:bg-[#F8F9FB] focus-visible:outline-[#101828]"
        : "bg-[#101828] text-white hover:bg-[#1D2939] focus-visible:outline-[#101828]";

  return (
    <button
      type="button"
      onClick={openBooking}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${variantClasses} ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
