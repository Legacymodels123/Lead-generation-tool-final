"use client";

import { useEffect, useState, useCallback } from "react";
import { Header } from "@/components/layout/Header";
import { DataTable, type Column } from "@/components/shared/DataTable";
import { FilterBar } from "@/components/shared/FilterBar";
import { BulkActionBar } from "@/components/shared/BulkActionBar";
import { ConfidenceBadge, StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Contact } from "@/lib/types/database";
import { REVIEW_STATUSES, EMAIL_STATUSES } from "@/lib/types/database";
import { Plus, Upload } from "lucide-react";

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<string[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    job_title: "",
    email: "",
  });

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (filters.review_status) params.set("review_status", filters.review_status);
    if (filters.email_status) params.set("email_status", filters.email_status);
    const res = await fetch(`/api/contacts?${params}`);
    const json = await res.json();
    setContacts(json.data ?? []);
    setLoading(false);
  }, [search, filters]);

  useEffect(() => {
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
  }, [load]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setShowCreate(false);
    setForm({ first_name: "", last_name: "", job_title: "", email: "" });
    load();
  }

  async function handleBulkApprove() {
    await fetch("/api/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contactIds: selected, action: "approve" }),
    });
    setSelected([]);
    load();
  }

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    fd.append("type", "contacts");
    await fetch("/api/import", { method: "POST", body: fd });
    load();
  }

  const columns: Column<Contact>[] = [
    {
      key: "name",
      header: "Contact",
      cell: (row) => (
        <div>
          <p className="font-medium">{row.full_name}</p>
          <p className="text-xs text-muted">{row.job_title}</p>
        </div>
      ),
    },
    {
      key: "company",
      header: "Company",
      cell: (row) => (row.company as { company_name?: string })?.company_name ?? "—",
    },
    { key: "email", header: "Email", cell: (row) => row.email ?? "—" },
    {
      key: "email_status",
      header: "Email Status",
      cell: (row) => <StatusBadge status={row.email_status} />,
    },
    {
      key: "confidence",
      header: "Confidence",
      cell: (row) => <ConfidenceBadge confidence={row.email_confidence} />,
    },
    {
      key: "review",
      header: "Review",
      cell: (row) => <StatusBadge status={row.review_status} />,
    },
  ];

  return (
    <>
      <Header
        title="Contacts"
        description="Manage contacts and email discovery results"
        actions={
          <div className="flex gap-2">
            <label>
              <input type="file" accept=".csv" className="hidden" onChange={handleImport} />
              <Button variant="secondary" size="sm" asChild>
                <span><Upload className="h-4 w-4 mr-1" />Import CSV</span>
              </Button>
            </label>
            <Button size="sm" onClick={() => setShowCreate(true)}>
              <Plus className="h-4 w-4 mr-1" />Add Contact
            </Button>
          </div>
        }
      />
      <div className="p-8 space-y-4">
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          filters={[
            { key: "review_status", label: "Review", options: [...REVIEW_STATUSES] },
            { key: "email_status", label: "Email", options: [...EMAIL_STATUSES] },
          ]}
          filterValues={filters}
          onFilterChange={(k, v) => setFilters((f) => ({ ...f, [k]: v }))}
          onClear={() => setFilters({})}
        />
        <BulkActionBar
          selectedCount={selected.length}
          actions={[
            { label: "Approve", onClick: handleBulkApprove },
          ]}
          onClear={() => setSelected([])}
        />
        <div className="rounded-lg border border-border bg-surface shadow-card">
          <DataTable
            columns={columns}
            data={contacts}
            selected={selected}
            onSelect={setSelected}
            loading={loading}
            emptyTitle="No contacts yet"
            emptyDescription="Add contacts manually or import from CSV."
          />
        </div>
      </div>

      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Contact</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>First Name</Label>
                <Input
                  value={form.first_name}
                  onChange={(e) => setForm({ ...form, first_name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Last Name</Label>
                <Input
                  value={form.last_name}
                  onChange={(e) => setForm({ ...form, last_name: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Job Title</Label>
              <Input
                value={form.job_title}
                onChange={(e) => setForm({ ...form, job_title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <Button type="submit" className="w-full">Create Contact</Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
