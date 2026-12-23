import React from "react";

interface LogoProps {
  inverted?: boolean;
  className?: string;
}

export function Logo({ inverted = false, className = "" }: LogoProps) {
  const primaryColor = inverted ? "#FFFFFF" : "#101828";
  const accentColor = inverted ? "#34D399" : "#087F5B";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="26"
          height="26"
          rx="7"
          fill={inverted ? "rgba(255,255,255,0.08)" : "#101828"}
          stroke={inverted ? "rgba(255,255,255,0.16)" : "#101828"}
        />
        {/* Minimalist forward V + upward progress vector */}
        <path
          d="M7.5 9.5L12.7 19.5L16.2 12.6"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14.8 15.2L19.8 8.8M19.8 8.8H16.2M19.8 8.8V12.4"
          stroke={accentColor}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className="font-display text-[1.125rem] font-semibold tracking-[-0.03em]"
        style={{ color: primaryColor }}
      >
        Valueforth
      </span>
    </span>
  );
}
