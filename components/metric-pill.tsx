import { Badge } from "@/components/ui/badge";
import type { ConfidenceLevel } from "@/data/policy-data";

const styles: Record<ConfidenceLevel, string> = {
  High: "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-50",
  Medium: "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-50",
  Low: "bg-stone-100 text-stone-500 border-stone-200 hover:bg-stone-100",
};

export function MetricPill({ level }: { level: ConfidenceLevel }) {
  return (
    <Badge variant="outline" className={`text-xs font-medium ${styles[level]}`}>
      {level} confidence
    </Badge>
  );
}
