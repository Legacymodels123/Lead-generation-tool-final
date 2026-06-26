"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Users, ClipboardCheck, FlaskConical, FileText, Shield } from "lucide-react";

interface Metrics {
  companies: number;
  contacts: number;
  reviewQueue: number;
  activeRuns: number;
  exports: number;
  evidence: number;
}

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((r) => r.json())
      .then((d) => {
        setMetrics(d.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const cards = [
    { label: "Companies", value: metrics?.companies, icon: Building2, href: "/companies" },
    { label: "Contacts", value: metrics?.contacts, icon: Users, href: "/contacts" },
    { label: "Review Queue", value: metrics?.reviewQueue, icon: ClipboardCheck, href: "/review-queue", accent: true },
    { label: "Active Runs", value: metrics?.activeRuns, icon: FlaskConical, href: "/research-runs" },
    { label: "Evidence Records", value: metrics?.evidence, icon: Shield, href: "/companies" },
    { label: "Exports", value: metrics?.exports, icon: FileText, href: "/exports" },
  ];

  return (
    <>
      <Header
        title="Dashboard"
        description="Overview of your lead intelligence pipeline"
      />
      <div className="p-8">
        {loading ? (
          <p className="text-sm text-muted">Loading metrics…</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {cards.map(({ label, value, icon: Icon, href, accent }) => (
              <a key={label} href={href}>
                <Card className="hover:shadow-elevated transition-shadow cursor-pointer">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted">{label}</CardTitle>
                    <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${accent ? "bg-accent-soft text-accent" : "bg-background text-muted"}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-semibold">{value ?? 0}</p>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { label: "Discover emails for a contact", href: "/email-discovery" },
                { label: "Review pending contacts", href: "/review-queue" },
                { label: "Export HubSpot-ready data", href: "/exports" },
                { label: "Import companies from CSV", href: "/companies" },
              ].map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  className="flex items-center justify-between rounded-md border border-border px-4 py-3 text-sm hover:bg-background transition-colors"
                >
                  {action.label}
                  <span className="text-accent">→</span>
                </a>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Data Quality Principles</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted">
                <li>• Never mark inferred emails as certain without public evidence</li>
                <li>• Store source URLs and snippets for every data point</li>
                <li>• Never overwrite approved data automatically</li>
                <li>• New research creates suggestions, not blind replacements</li>
                <li>• LinkedIn URLs stored when found — no automated scraping</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
