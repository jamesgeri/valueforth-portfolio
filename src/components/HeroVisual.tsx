"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

type PillarKey = "finance" | "technology" | "growth";

const PILLAR_VIEWS: Record<
  PillarKey,
  {
    label: string;
    headline: string;
    metricLabel: string;
    metricValue: string;
    delta: string;
    points: number[];
    nodes: { label: string; status: string }[];
  }
> = {
  finance: {
    label: "Finance",
    headline: "Executive Cash & Margin Visibility",
    metricLabel: "Monthly Close Cadence",
    metricValue: "Day 4",
    delta: "62% faster close",
    points: [28, 34, 38, 46, 54, 63, 74, 86],
    nodes: [
      { label: "General Ledger", status: "Reconciled" },
      { label: "13-Week Cash Model", status: "Live" },
      { label: "Board Package", status: "Ready" },
    ],
  },
  technology: {
    label: "Technology",
    headline: "Connected ERP & Automated Workflows",
    metricLabel: "Automated Journal & AP Flow",
    metricValue: "88%",
    delta: "Zero manual CSVs",
    points: [22, 30, 44, 49, 62, 70, 81, 90],
    nodes: [
      { label: "ERP & Billing Sync", status: "Connected" },
      { label: "AI Invoice Intake", status: "Active" },
      { label: "Exception Routing", status: "Verified" },
    ],
  },
  growth: {
    label: "Growth",
    headline: "Forward Trajectory & Capital Efficiency",
    metricLabel: "Operating Margin Lift",
    metricValue: "+4.8 pts",
    delta: "Forecast variance ±1.6%",
    points: [26, 31, 41, 52, 58, 72, 83, 94],
    nodes: [
      { label: "SKU & Cohort FP&A", status: "Modeled" },
      { label: "Scenario Planning", status: "3 Cases" },
      { label: "Capital Roadmap", status: "Aligned" },
    ],
  },
};

function buildSplinePath(points: number[], width: number, height: number): string {
  const stepX = width / (points.length - 1);
  const coords = points.map((val, i) => ({
    x: i * stepX,
    y: height - (val / 100) * height,
  }));

  let d = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const curr = coords[i];
    const next = coords[i + 1];
    const midX = (curr.x + next.x) / 2;
    d += ` C ${midX.toFixed(1)} ${curr.y.toFixed(1)}, ${midX.toFixed(1)} ${next.y.toFixed(1)}, ${next.x.toFixed(1)} ${next.y.toFixed(1)}`;
  }
  return d;
}

export function HeroVisual() {
  const [active, setActive] = useState<PillarKey>("finance");
  const view = PILLAR_VIEWS[active];

  const chartW = 360;
  const chartH = 124;
  const linePath = buildSplinePath(view.points, chartW, chartH);
  const areaPath = `${linePath} L ${chartW} ${chartH} L 0 ${chartH} Z`;
  const lastY = chartH - (view.points[view.points.length - 1] / 100) * chartH;

  return (
    <div className="relative">
      {/* Soft architectural ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[28px] bg-gradient-to-tr from-[#087F5B]/[0.06] via-transparent to-[#101828]/[0.05] blur-xl"
      />

      <div className="relative overflow-hidden rounded-2xl border border-[#101828]/10 bg-white shadow-[0_20px_60px_-24px_rgba(16,24,40,0.16)]">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#101828]/8 bg-[#F8F9FB]/70 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#087F5B] animate-vf-pulse" />
            <span className="text-xs font-medium tracking-wide text-[#475467]">
              Valueforth Operating Architecture
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Valueforth core pillars"
            className="inline-flex rounded-lg border border-[#101828]/8 bg-white p-0.5"
          >
            {(["finance", "technology", "growth"] as const).map((key) => {
              const selected = active === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(key)}
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
                    selected
                      ? "bg-[#101828] text-white shadow-2xs"
                      : "text-[#667085] hover:text-[#101828]"
                  }`}
                >
                  {PILLAR_VIEWS[key].label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main visual canvas */}
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#667085]">
                {view.metricLabel}
              </p>
              <div className="mt-1 flex items-baseline gap-2.5">
                <span className="font-display text-3xl font-semibold tracking-tight text-[#101828] tabular-nums">
                  {view.metricValue}
                </span>
                <span className="inline-flex items-center gap-0.5 rounded-full bg-[#ECFDF5] px-2 py-0.5 text-xs font-medium text-[#087F5B]">
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  {view.delta}
                </span>
              </div>
            </div>
            <span className="rounded-md border border-[#101828]/8 bg-[#F8F9FB] px-2.5 py-1 text-[11px] font-medium text-[#667085]">
              Illustrative model
            </span>
          </div>

          <p className="mt-2 text-sm text-[#475467]">{view.headline}</p>

          {/* Animated SVG trajectory chart */}
          <div className="mt-5 rounded-xl border border-[#101828]/6 bg-[#F8F9FB]/60 p-4">
            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              className="h-[132px] w-full overflow-visible"
              role="img"
              aria-label={`Abstract forward growth curve for ${view.label}`}
            >
              <defs>
                <linearGradient id="vfAreaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#087F5B" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#087F5B" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Subtle horizontal reference gridlines */}
              {[0.25, 0.5, 0.75].map((ratio) => (
                <line
                  key={ratio}
                  x1="0"
                  y1={chartH * ratio}
                  x2={chartW}
                  y2={chartH * ratio}
                  stroke="#101828"
                  strokeOpacity="0.06"
                  strokeDasharray="3 4"
                />
              ))}

              {/* Area fill */}
              <path d={areaPath} fill="url(#vfAreaFill)" />

              {/* Base curve */}
              <path
                d={linePath}
                fill="none"
                stroke="#087F5B"
                strokeWidth="2.25"
                strokeLinecap="round"
              />

              {/* Subtle animated pulse overlay along curve */}
              <path
                d={linePath}
                fill="none"
                stroke="#101828"
                strokeOpacity="0.22"
                strokeWidth="2.25"
                strokeDasharray="6 30"
                strokeLinecap="round"
                className="animate-vf-flow"
              />

              {/* Endpoint node */}
              <circle
                cx={chartW}
                cy={lastY}
                r="7"
                fill="#087F5B"
                fillOpacity="0.16"
                className="animate-vf-pulse"
              />
              <circle
                cx={chartW}
                cy={lastY}
                r="3.5"
                fill="#087F5B"
                stroke="#FFFFFF"
                strokeWidth="1.75"
              />
            </svg>
          </div>

          {/* Connected Systems Nodes */}
          <div className="mt-5">
            <div className="mb-2.5 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.1em] text-[#667085]">
              <span>Connected Workflow Layer</span>
              <span className="text-[#087F5B]">Synchronized</span>
            </div>

            <div className="relative grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {view.nodes.map((node, index) => (
                <div
                  key={node.label}
                  className="relative rounded-xl border border-[#101828]/8 bg-[#F8F9FB]/75 px-3.5 py-3 transition-colors hover:border-[#101828]/16 hover:bg-white"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#667085] tabular-nums">
                      0{index + 1}
                    </span>
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-[#087F5B]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-[#101828]">
                    {node.label}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#667085]">
                    {node.status}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
