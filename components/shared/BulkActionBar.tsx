"use client";

import { Button } from "@/components/ui/button";

interface BulkActionBarProps {
  selectedCount: number;
  actions: { label: string; onClick: () => void; variant?: "default" | "destructive" | "secondary" }[];
  onClear: () => void;
}

export function BulkActionBar({ selectedCount, actions, onClear }: BulkActionBarProps) {
  if (selectedCount === 0) return null;

  return (
    <div className="flex items-center gap-3 rounded-lg border border-accent/20 bg-accent-soft px-4 py-2.5">
      <span className="text-sm font-medium text-accent">
        {selectedCount} selected
      </span>
      <div className="flex items-center gap-2">
        {actions.map((action) => (
          <Button
            key={action.label}
            size="sm"
            variant={action.variant ?? "secondary"}
            onClick={action.onClick}
          >
            {action.label}
          </Button>
        ))}
        <Button size="sm" variant="ghost" onClick={onClear}>
          Clear
        </Button>
      </div>
    </div>
  );
}
