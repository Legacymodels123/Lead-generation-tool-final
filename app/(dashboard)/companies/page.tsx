"use client";

import { useEffect, useState, useCallback } from "react";
import { Header } from "@/components/layout/Header";
import { DataTable, type Column } from "@/components/shared/DataTable";
import { FilterBar } from "@/components/shared/FilterBar";
import { BulkActionBar } from "@/components/shared/BulkActionBar";
import { ConfidenceBadge, StatusBadge } from "@/components/shared/StatusBadge";
import { CompanyDetailDrawer } from "@/components/companies/CompanyDetailDrawer";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Company } from "@/lib/types/database";
import { SECTORS, RESEARCH_STATUSES } from "@/lib/types/database";
import { formatNumber } from "@/lib/utils";
import { Plus, Upload } from "lucide-react";

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<string[]>([]);
  const [detailCompany, setDetailCompany] = useState<Company | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ company_name: "", domain: "", country: "", sector: "" });

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (filters.sector) params.set("sector", filters.sector);
    if (filters.research_status) params.set("research_status", filters.research_status);
    const res = await fetch(`/api/companies?${params}`);
    const json = await res.json();
    setCompanies(json.data ?? []);
    setLoading(false);
  }, [search, filters]);

  useEffect(() => {
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
  }, [load]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/companies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setShowCreate(false);
    setForm({ company_name: "", domain: "", country: "", sector: "" });
    load();
  }

  async function handleBulkDelete() {
    for (const id of selected) {
      await fetch(`/api/companies/${id}`, { method: "DELETE" });
    }
    setSelected([]);
    load();
  }

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    fd.append("type", "companies");
    await fetch("/api/import", { method: "POST", body: fd });
    load();
  }

  const columns: Column<Company>[] = [
    {
      key: "name",
      header: "Company",
      cell: (row) => (
        <div>
          <p className="font-medium">{row.company_name}</p>
          <p className="text-xs text-muted">{row.domain}</p>
        </div>
      ),
    },
    { key: "country", header: "Country", cell: (row) => row.country ?? "—" },
    { key: "sector", header: "Sector", cell: (row) => row.sector ?? "—" },
    {
      key: "employees",
      header: "Employees",
      cell: (row) => formatNumber(row.number_of_employees),
    },
    {
      key: "confidence",
      header: "Confidence",
      cell: (row) => <ConfidenceBadge confidence={row.data_confidence} />,
    },
    {
      key: "status",
      header: "Research",
      cell: (row) => <StatusBadge status={row.research_status} />,
    },
  ];

  return (
    <>
      <Header
        title="Companies"
        description="Manage and enrich company records"
        actions={
          <div className="flex gap-2">
            <label>
              <input type="file" accept=".csv" className="hidden" onChange={handleImport} />
              <Button variant="secondary" size="sm" asChild>
                <span><Upload className="h-4 w-4 mr-1" />Import CSV</span>
              </Button>
            </label>
            <Button size="sm" onClick={() => setShowCreate(true)}>
              <Plus className="h-4 w-4 mr-1" />Add Company
            </Button>
          </div>
        }
      />
      <div className="p-8 space-y-4">
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          filters={[
            { key: "sector", label: "Sector", options: [...SECTORS] },
            { key: "research_status", label: "Status", options: [...RESEARCH_STATUSES] },
          ]}
          filterValues={filters}
          onFilterChange={(k, v) => setFilters((f) => ({ ...f, [k]: v }))}
          onClear={() => setFilters({})}
        />
        <BulkActionBar
          selectedCount={selected.length}
          actions={[{ label: "Delete", onClick: handleBulkDelete, variant: "destructive" }]}
          onClear={() => setSelected([])}
        />
        <div className="rounded-lg border border-border bg-surface shadow-card">
          <DataTable
            columns={columns}
            data={companies}
            selected={selected}
            onSelect={setSelected}
            onRowClick={setDetailCompany}
            loading={loading}
            emptyTitle="No companies yet"
            emptyDescription="Add a company or import from CSV to get started."
          />
        </div>
      </div>

      <CompanyDetailDrawer
        company={detailCompany}
        open={!!detailCompany}
        onClose={() => setDetailCompany(null)}
      />

      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Company</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-2">
              <Label>Company Name *</Label>
              <Input
                value={form.company_name}
                onChange={(e) => setForm({ ...form, company_name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Domain</Label>
              <Input
                value={form.domain}
                onChange={(e) => setForm({ ...form, domain: e.target.value })}
                placeholder="example.com"
              />
            </div>
            <div className="space-y-2">
              <Label>Country</Label>
              <Input
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Sector</Label>
              <Select
                value={form.sector}
                onValueChange={(v) => setForm({ ...form, sector: v })}
              >
                <SelectTrigger><SelectValue placeholder="Select sector" /></SelectTrigger>
                <SelectContent>
                  {SECTORS.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="w-full">Create Company</Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
