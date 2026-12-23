import {
  Layers,
  Compass,
  Cpu,
  Sparkles,
  BarChart3,
  TrendingUp,
} from "lucide-react";
import type { ServiceItem } from "@/data/content";

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: ServiceItem["icon"];
  className?: string;
}) {
  switch (name) {
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "compass":
      return <Compass className={className} aria-hidden="true" />;
    case "cpu":
      return <Cpu className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "barChart":
      return <BarChart3 className={className} aria-hidden="true" />;
    case "trendingUp":
      return <TrendingUp className={className} aria-hidden="true" />;
  }
}
