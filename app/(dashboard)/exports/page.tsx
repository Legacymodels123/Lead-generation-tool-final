"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { EmptyState } from "@/components/shared/EmptyState";
import type { ExportJob } from "@/lib/types/database";
import { EXPORT_TYPES } from "@/lib/types/database";
import { formatDateTime } from "@/lib/utils";
import { Download, FileDown } from "lucide-react";

export default function ExportsPage() {
  const [jobs, setJobs] = useState<ExportJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState<string | null>(null);

  async function load() {
    const res = await fetch("/api/exports");
    const json = await res.json();
    setJobs(json.data ?? []);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function handleExport(export_type: string) {
    setExporting(export_type);
    await fetch("/api/exports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ export_type }),
    });
    setExporting(null);
    load();
  }

  return (
    <>
      <Header
        title="Exports"
        description="Generate CSV exports for HubSpot and data backup"
      />
      <div className="p-8 space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {EXPORT_TYPES.map((type) => (
            <Button
              key={type}
              variant="secondary"
              className="h-auto py-4 flex flex-col gap-1"
              onClick={() => handleExport(type)}
              disabled={exporting === type}
            >
              <FileDown className="h-5 w-5" />
              <span className="text-sm">{exporting === type ? "Exporting…" : type}</span>
            </Button>
          ))}
        </div>

        <div>
          <h2 className="text-sm font-semibold mb-3">Export History</h2>
          {loading ? (
            <p className="text-sm text-muted">Loading…</p>
          ) : jobs.length === 0 ? (
            <EmptyState
              title="No exports yet"
              description="Generate your first export using the buttons above."
              icon={<Download className="h-5 w-5" />}
            />
          ) : (
            <div className="space-y-2">
              {jobs.map((job) => (
                <Card key={job.id}>
                  <CardContent className="flex items-center justify-between p-4">
                    <div>
                      <p className="text-sm font-medium">{job.export_type}</p>
                      <p className="text-xs text-muted">
                        {job.record_count ?? 0} records · {formatDateTime(job.created_at)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <StatusBadge status={job.status} />
                      {job.file_path && job.status === "Completed" && (
                        <a href={job.file_path} download>
                          <Button size="sm" variant="outline">
                            <Download className="h-3.5 w-3.5 mr-1" />
                            Download
                          </Button>
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
