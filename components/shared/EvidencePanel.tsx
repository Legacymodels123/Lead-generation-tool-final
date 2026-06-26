import type { Evidence } from "@/lib/types/database";
import { ConfidenceBadge } from "@/components/shared/StatusBadge";
import { formatDateTime } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

interface EvidencePanelProps {
  evidence: Evidence[];
  loading?: boolean;
}

export function EvidencePanel({ evidence, loading }: EvidencePanelProps) {
  if (loading) {
    return <p className="text-sm text-muted py-4">Loading evidence…</p>;
  }

  if (evidence.length === 0) {
    return (
      <p className="text-sm text-muted py-4">
        No evidence recorded. All data points should have source URLs and snippets.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {evidence.map((ev) => (
        <div
          key={ev.id}
          className="rounded-lg border border-border bg-background p-4"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              {ev.source_url ? (
                <a
                  href={ev.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-accent hover:underline flex items-center gap-1 truncate"
                >
                  {ev.source_domain ?? ev.source_url}
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
              ) : (
                <span className="text-sm font-medium text-muted">No source URL</span>
              )}
              {ev.source_type && (
                <p className="text-xs text-muted mt-0.5">{ev.source_type}</p>
              )}
            </div>
            <ConfidenceBadge confidence={ev.confidence} />
          </div>
          {ev.extracted_value && (
            <p className="mt-2 text-sm font-mono text-foreground bg-surface rounded px-2 py-1 border border-border">
              {ev.extracted_value}
            </p>
          )}
          {ev.extracted_text && (
            <p className="mt-2 text-xs text-muted line-clamp-3">{ev.extracted_text}</p>
          )}
          <p className="mt-2 text-xs text-muted">{formatDateTime(ev.checked_at ?? ev.created_at)}</p>
        </div>
      ))}
    </div>
  );
}
