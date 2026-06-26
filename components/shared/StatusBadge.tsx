import type { DataConfidence, EmailStatus, ResearchStatus, ReviewStatus, RunStatus } from "@/lib/types/database";
import { Badge } from "@/components/ui/badge";

type StatusValue = ResearchStatus | ReviewStatus | EmailStatus | RunStatus | string;

const statusVariantMap: Record<string, "default" | "secondary" | "success" | "warning" | "error" | "accent" | "outline"> = {
  "Not started": "secondary",
  "In progress": "accent",
  "Running": "accent",
  "Pending": "secondary",
  "Processing": "accent",
  Completed: "success",
  Failed: "error",
  Cancelled: "secondary",
  "Needs review": "warning",
  New: "secondary",
  Approved: "success",
  Rejected: "error",
  "Synced to HubSpot": "success",
  Suppressed: "error",
  "Not searched": "secondary",
  "Exact public found": "success",
  Verified: "success",
  "Pattern high": "success",
  "Pattern medium": "warning",
  "Pattern low": "warning",
  "Catch-all / unknown": "warning",
  Risky: "error",
  "Not found": "secondary",
  "Do not use": "error",
};

export function StatusBadge({ status }: { status: StatusValue | null | undefined }) {
  if (!status) return <Badge variant="secondary">—</Badge>;
  const variant = statusVariantMap[status] ?? "outline";
  return <Badge variant={variant}>{status}</Badge>;
}

export function ConfidenceBadge({ confidence }: { confidence: DataConfidence | null | undefined }) {
  if (!confidence) return <Badge variant="secondary">—</Badge>;
  const variantMap: Record<DataConfidence, "success" | "warning" | "error" | "secondary" | "outline"> = {
    Confirmed: "success",
    High: "success",
    Medium: "warning",
    Low: "outline",
    "Do not use": "error",
  };
  return <Badge variant={variantMap[confidence]}>{confidence}</Badge>;
}
