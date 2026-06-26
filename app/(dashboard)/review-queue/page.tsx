"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { ReviewQueueItem } from "@/components/shared/ReviewQueueItem";
import { EmptyState } from "@/components/shared/EmptyState";
import type { Contact } from "@/lib/types/database";
import { ClipboardCheck } from "lucide-react";

export default function ReviewQueuePage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/contacts?review_status=Needs review");
    const needsReview = await res.json();
    const res2 = await fetch("/api/contacts?review_status=New");
    const newContacts = await res2.json();
    setContacts([...(needsReview.data ?? []), ...(newContacts.data ?? [])]);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function handleAction(id: string, action: "approve" | "reject" | "suppress") {
    await fetch("/api/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contactIds: [id], action }),
    });
    load();
  }

  return (
    <>
      <Header
        title="Review Queue"
        description="Approve, reject, or suppress contact data before HubSpot sync"
      />
      <div className="p-8">
        {loading ? (
          <p className="text-sm text-muted">Loading queue…</p>
        ) : contacts.length === 0 ? (
          <EmptyState
            title="Review queue is empty"
            description="Contacts needing review will appear here after research runs."
            icon={<ClipboardCheck className="h-5 w-5" />}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {contacts.map((contact) => (
              <ReviewQueueItem
                key={contact.id}
                contact={contact}
                onApprove={(id) => handleAction(id, "approve")}
                onReject={(id) => handleAction(id, "reject")}
                onSuppress={(id) => handleAction(id, "suppress")}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
