import type { ResearchRun } from "@/lib/types/database";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { formatDateTime } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface ResearchRunTimelineProps {
  runs: ResearchRun[];
}

export function ResearchRunTimeline({ runs }: ResearchRunTimelineProps) {
  if (runs.length === 0) {
    return <p className="text-sm text-muted">No research runs yet.</p>;
  }

  return (
    <div className="space-y-0">
      {runs.map((run, i) => (
        <div key={run.id} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "h-3 w-3 rounded-full border-2",
                run.status === "Completed"
                  ? "bg-success border-success"
                  : run.status === "Failed"
                    ? "bg-error border-error"
                    : run.status === "Running"
                      ? "bg-accent border-accent animate-pulse"
                      : "bg-border border-border"
              )}
            />
            {i < runs.length - 1 && <div className="w-px flex-1 bg-border my-1" />}
          </div>
          <div className="pb-6 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-medium">{run.run_type}</span>
              <StatusBadge status={run.status} />
            </div>
            {run.input_query && (
              <p className="text-xs text-muted mt-0.5">{run.input_query}</p>
            )}
            {run.result_summary && (
              <p className="text-sm text-foreground mt-1">{run.result_summary}</p>
            )}
            <div className="flex gap-3 mt-1 text-xs text-muted">
              <span>{run.sources_checked ?? 0} sources</span>
              <span>{formatDateTime(run.created_at)}</span>
            </div>
            {run.error_message && (
              <p className="text-xs text-error mt-1">{run.error_message}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
