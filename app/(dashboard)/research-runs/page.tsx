"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { ResearchRunTimeline } from "@/components/shared/ResearchRunTimeline";
import { FilterBar } from "@/components/shared/FilterBar";
import { EmptyState } from "@/components/shared/EmptyState";
import type { ResearchRun } from "@/lib/types/database";
import { RUN_STATUSES } from "@/lib/types/database";
import { FlaskConical } from "lucide-react";

export default function ResearchRunsPage() {
  const [runs, setRuns] = useState<ResearchRun[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<Record<string, string>>({});

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.status) params.set("status", filters.status);
    fetch(`/api/research-runs?${params}`)
      .then((r) => r.json())
      .then((d) => {
        setRuns(d.data ?? []);
        setLoading(false);
      });
  }, [filters]);

  return (
    <>
      <Header
        title="Research Runs"
        description="Track company research, email discovery, and enrichment jobs"
      />
      <div className="p-8 space-y-4">
        <FilterBar
          search=""
          onSearchChange={() => {}}
          filters={[{ key: "status", label: "Status", options: [...RUN_STATUSES] }]}
          filterValues={filters}
          onFilterChange={(k, v) => setFilters((f) => ({ ...f, [k]: v }))}
          onClear={() => setFilters({})}
        />
        <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
          {loading ? (
            <p className="text-sm text-muted">Loading runs…</p>
          ) : runs.length === 0 ? (
            <EmptyState
              title="No research runs"
              description="Research runs are created when you discover emails or enrich companies."
              icon={<FlaskConical className="h-5 w-5" />}
            />
          ) : (
            <ResearchRunTimeline runs={runs} />
          )}
        </div>
      </div>
    </>
  );
}
