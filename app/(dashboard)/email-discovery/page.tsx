"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Contact, Company, EmailCandidate } from "@/lib/types/database";
import { ContactCard } from "@/components/contacts/ContactCard";
import { ConfidenceBar } from "@/components/shared/ConfidenceBar";
import { ConfidenceBadge } from "@/components/shared/StatusBadge";
import { EvidencePanel } from "@/components/shared/EvidencePanel";
import { EmptyState } from "@/components/shared/EmptyState";
import { Search, Mail } from "lucide-react";

export default function EmailDiscoveryPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [candidates, setCandidates] = useState<EmailCandidate[]>([]);
  const [evidence, setEvidence] = useState<EmailCandidate["evidence"]>([]);
  const [search, setSearch] = useState("");
  const [discovering, setDiscovering] = useState(false);
  const [manualForm, setManualForm] = useState({
    firstName: "",
    lastName: "",
    domain: "",
  });

  useEffect(() => {
    fetch("/api/contacts").then((r) => r.json()).then((d) => setContacts(d.data ?? []));
  }, []);

  const filteredContacts = contacts.filter(
    (c) =>
      !search ||
      c.full_name?.toLowerCase().includes(search.toLowerCase()) ||
      c.email?.toLowerCase().includes(search.toLowerCase())
  );

  async function runDiscovery(contact?: Contact) {
    const firstName = contact?.first_name ?? manualForm.firstName;
    const lastName = contact?.last_name ?? manualForm.lastName;
    const domain =
      contact?.company
        ? (contact.company as Company).domain
        : manualForm.domain;

    if (!firstName || !lastName || !domain) return;

    setDiscovering(true);
    setSelectedContact(contact ?? null);

    const res = await fetch("/api/email-discovery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contactId: contact?.id,
        firstName,
        lastName,
        domain,
        companyId: contact?.company_id,
      }),
    });

    const json = await res.json();
    setCandidates(json.data?.candidates ?? []);
    setEvidence(json.data?.evidence ?? []);
    setDiscovering(false);
  }

  return (
    <>
      <Header
        title="Email Discovery"
        description="Find and score business email candidates with evidence"
      />
      <div className="flex h-[calc(100vh-89px)]">
        {/* Left panel — contacts/companies */}
        <div className="w-80 border-r border-border bg-surface flex flex-col">
          <div className="p-4 border-b border-border">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <Input
                placeholder="Search contacts…"
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            <p className="text-xs font-medium text-muted uppercase tracking-wide">Contacts</p>
            {filteredContacts.length === 0 ? (
              <p className="text-sm text-muted">No contacts found</p>
            ) : (
              filteredContacts.map((c) => (
                <div
                  key={c.id}
                  onClick={() => runDiscovery(c)}
                  className={`cursor-pointer rounded-lg transition-all ${selectedContact?.id === c.id ? "ring-2 ring-accent" : ""}`}
                >
                  <ContactCard contact={c} />
                </div>
              ))
            )}
          </div>
          <div className="border-t border-border p-4 space-y-3">
            <p className="text-xs font-medium text-muted uppercase tracking-wide">Manual Discovery</p>
            <div className="space-y-2">
              <Input
                placeholder="First name"
                value={manualForm.firstName}
                onChange={(e) => setManualForm({ ...manualForm, firstName: e.target.value })}
              />
              <Input
                placeholder="Last name"
                value={manualForm.lastName}
                onChange={(e) => setManualForm({ ...manualForm, lastName: e.target.value })}
              />
              <Input
                placeholder="Domain (e.g. company.com)"
                value={manualForm.domain}
                onChange={(e) => setManualForm({ ...manualForm, domain: e.target.value })}
              />
              <Button
                className="w-full"
                onClick={() => runDiscovery()}
                disabled={discovering}
              >
                <Mail className="h-4 w-4 mr-1" />
                {discovering ? "Discovering…" : "Discover"}
              </Button>
            </div>
          </div>
        </div>

        {/* Center panel — candidates */}
        <div className="flex-1 overflow-y-auto p-6">
          <h2 className="text-sm font-semibold mb-4">Email Candidates</h2>
          {discovering ? (
            <p className="text-sm text-muted">Running email discovery…</p>
          ) : candidates.length === 0 ? (
            <EmptyState
              title="No candidates yet"
              description="Select a contact or enter details manually to discover emails."
              icon={<Mail className="h-5 w-5" />}
            />
          ) : (
            <div className="space-y-3">
              {candidates.map((c) => (
                <Card key={c.email} className={c.rejected ? "opacity-50" : ""}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-sm font-medium">{c.email}</p>
                        <p className="text-xs text-muted mt-0.5">Pattern: {c.pattern}</p>
                        {c.rejectionReason && (
                          <p className="text-xs text-error mt-1">{c.rejectionReason}</p>
                        )}
                      </div>
                      <ConfidenceBadge confidence={c.confidence} />
                    </div>
                    <div className="mt-3">
                      <ConfidenceBar score={c.score} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Right panel — evidence */}
        <div className="w-96 border-l border-border bg-surface overflow-y-auto p-6">
          <h2 className="text-sm font-semibold mb-4">Evidence</h2>
          <EvidencePanel evidence={evidence} />
        </div>
      </div>
    </>
  );
}
