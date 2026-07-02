import { loopwerkCopy } from "@/config/loopwerk";

export function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-[var(--lw-radius-sm)] bg-[var(--lw-success)]/10 px-3 py-1 text-sm font-medium text-[var(--lw-success)]">
      <span className="h-2 w-2 rounded-full bg-[var(--lw-success)]" />
      {loopwerkCopy.common.liveBadge}
    </span>
  );
}
