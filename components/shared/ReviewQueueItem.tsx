import type { Contact } from "@/lib/types/database";
import { ContactCard } from "@/components/contacts/ContactCard";
import { Button } from "@/components/ui/button";
import { Check, X, Ban } from "lucide-react";

interface ReviewQueueItemProps {
  contact: Contact;
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
  onSuppress?: (id: string) => void;
}

export function ReviewQueueItem({
  contact,
  onApprove,
  onReject,
  onSuppress,
}: ReviewQueueItemProps) {
  return (
    <div className="space-y-3">
      <ContactCard contact={contact} />
      <div className="flex gap-2">
        <Button size="sm" onClick={() => onApprove?.(contact.id)}>
          <Check className="h-3.5 w-3.5 mr-1" />
          Approve
        </Button>
        <Button size="sm" variant="secondary" onClick={() => onReject?.(contact.id)}>
          <X className="h-3.5 w-3.5 mr-1" />
          Reject
        </Button>
        <Button size="sm" variant="destructive" onClick={() => onSuppress?.(contact.id)}>
          <Ban className="h-3.5 w-3.5 mr-1" />
          Suppress
        </Button>
      </div>
    </div>
  );
}
