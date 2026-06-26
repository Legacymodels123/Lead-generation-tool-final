import type { Contact } from "@/lib/types/database";
import { Card, CardContent } from "@/components/ui/card";
import { ConfidenceBadge, StatusBadge } from "@/components/shared/StatusBadge";
import { getInitials } from "@/lib/utils";
import { Mail, Linkedin } from "lucide-react";

interface ContactCardProps {
  contact: Contact;
  onClick?: () => void;
}

export function ContactCard({ contact, onClick }: ContactCardProps) {
  const name = contact.full_name ?? `${contact.first_name ?? ""} ${contact.last_name ?? ""}`.trim();

  return (
    <Card
      className={onClick ? "cursor-pointer hover:shadow-elevated transition-shadow" : undefined}
      onClick={onClick}
    >
      <CardContent className="p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sidebar text-white text-sm font-medium">
            {getInitials(name || "?")}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-foreground truncate">{name || "Unknown"}</h3>
                {contact.job_title && (
                  <p className="text-sm text-muted truncate">{contact.job_title}</p>
                )}
              </div>
              <ConfidenceBadge confidence={contact.email_confidence} />
            </div>
            {contact.email && (
              <p className="mt-2 text-sm flex items-center gap-1.5 text-foreground">
                <Mail className="h-3.5 w-3.5 text-muted shrink-0" />
                <span className="truncate">{contact.email}</span>
              </p>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              {contact.dmu_role && contact.dmu_role !== "Unknown" && (
                <StatusBadge status={contact.dmu_role} />
              )}
              {contact.email_status && <StatusBadge status={contact.email_status} />}
              {contact.review_status && <StatusBadge status={contact.review_status} />}
            </div>
            {contact.linkedin_url && (
              <a
                href={contact.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs text-accent hover:underline"
                onClick={(e) => e.stopPropagation()}
              >
                <Linkedin className="h-3 w-3" />
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
