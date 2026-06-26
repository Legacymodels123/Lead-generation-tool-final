"use client";

import type { Company, Contact, Evidence, ResearchRun } from "@/lib/types/database";
import { DetailDrawer } from "@/components/shared/DetailDrawer";
import { ConfidenceBadge, StatusBadge } from "@/components/shared/StatusBadge";
import { EvidencePanel } from "@/components/shared/EvidencePanel";
import { ResearchRunTimeline } from "@/components/shared/ResearchRunTimeline";
import { formatCurrency, formatDate, formatNumber } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { FlaskConical } from "lucide-react";

interface CompanyDetailDrawerProps {
  company: Company | null;
  open: boolean;
  onClose: () => void;
}

export function CompanyDetailDrawer({ company, open, onClose }: CompanyDetailDrawerProps) {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [evidence, setEvidence] = useState<Evidence[]>([]);
  const [runs, setRuns] = useState<ResearchRun[]>([]);
  const [researching, setResearching] = useState(false);

  useEffect(() => {
    if (!company?.id || !open) return;

    fetch(`/api/contacts?company_id=${company.id}`)
      .then((r) => r.json())
      .then((d) => setContacts(d.data ?? []));

    fetch(`/api/evidence?entity_type=company&entity_id=${company.id}`)
      .then((r) => r.json())
      .then((d) => setEvidence(d.data ?? []));

    fetch(`/api/research-runs`)
      .then((r) => r.json())
      .then((d) =>
        setRuns((d.data ?? []).filter((r: ResearchRun) => r.target_company_id === company.id))
      );
  }, [company?.id, open]);

  async function runResearch() {
    if (!company) return;
    setResearching(true);
    await fetch("/api/agents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        agent: "company-research",
        query: company.company_name,
        companyId: company.id,
        domain: company.domain,
      }),
    });
    setResearching(false);
    onClose();
  }

  if (!company) return null;

  return (
    <DetailDrawer
      open={open}
      onClose={onClose}
      title={company.company_name}
      subtitle={company.domain ?? undefined}
      width="xl"
    >
      <div className="space-y-6">
        <div className="flex items-center gap-2 flex-wrap">
          <ConfidenceBadge confidence={company.data_confidence} />
          <StatusBadge status={company.research_status} />
          {company.sector && <StatusBadge status={company.sector} />}
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <Field label="Website" value={company.website} />
          <Field label="Location" value={[company.city, company.country].filter(Boolean).join(", ")} />
          <Field label="Employees" value={formatNumber(company.number_of_employees)} />
          <Field label="Revenue" value={formatCurrency(company.annual_revenue)} />
          <Field label="Customer Type" value={company.customer_type} />
          <Field label="Business Focus" value={company.business_focus} />
          <Field label="Lead Source" value={company.lead_source} />
          <Field label="Updated" value={formatDate(company.updated_at)} />
        </div>

        {company.market_detail && (
          <Section title="Market Detail">
            <p className="text-sm text-muted">{company.market_detail}</p>
          </Section>
        )}
        {company.model_opportunity && (
          <Section title="Model Opportunity">
            <p className="text-sm text-muted">{company.model_opportunity}</p>
          </Section>
        )}

        <Section title={`Contacts (${contacts.length})`}>
          {contacts.length === 0 ? (
            <p className="text-sm text-muted">No contacts linked.</p>
          ) : (
            <div className="space-y-2">
              {contacts.map((c) => (
                <div key={c.id} className="flex items-center justify-between rounded-md border border-border px-3 py-2">
                  <div>
                    <p className="text-sm font-medium">{c.full_name}</p>
                    <p className="text-xs text-muted">{c.job_title}</p>
                  </div>
                  <ConfidenceBadge confidence={c.email_confidence} />
                </div>
              ))}
            </div>
          )}
        </Section>

        <Section title="Evidence">
          <EvidencePanel evidence={evidence} />
        </Section>

        <Section title="Research History">
          <ResearchRunTimeline runs={runs} />
        </Section>

        <Button onClick={runResearch} disabled={researching}>
          <FlaskConical className="h-4 w-4 mr-2" />
          {researching ? "Researching…" : "Run Company Research"}
        </Button>
      </div>
    </DetailDrawer>
  );
}

function Field({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <div>
      <p className="text-xs text-muted uppercase tracking-wide">{label}</p>
      <p className="mt-0.5 font-medium">{value || "—"}</p>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-semibold mb-2">{title}</h3>
      {children}
    </div>
  );
}
