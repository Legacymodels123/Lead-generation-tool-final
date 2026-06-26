import { confidenceBarColor } from "@/lib/email/confidence";
import { cn } from "@/lib/utils";

interface ConfidenceBarProps {
  score: number;
  showLabel?: boolean;
  className?: string;
}

export function ConfidenceBar({ score, showLabel = true, className }: ConfidenceBarProps) {
  const clamped = Math.max(0, Math.min(100, score));
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="h-1.5 flex-1 rounded-full bg-border overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all", confidenceBarColor(clamped))}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-muted w-8 text-right">{clamped}</span>
      )}
    </div>
  );
}
