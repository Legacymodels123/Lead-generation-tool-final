"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { EmptyState } from "./EmptyState";

export interface Column<T> {
  key: string;
  header: string;
  cell: (row: T) => React.ReactNode;
  className?: string;
}

interface DataTableProps<T extends { id: string }> {
  columns: Column<T>[];
  data: T[];
  selected?: string[];
  onSelect?: (ids: string[]) => void;
  onRowClick?: (row: T) => void;
  emptyTitle?: string;
  emptyDescription?: string;
  loading?: boolean;
}

export function DataTable<T extends { id: string }>({
  columns,
  data,
  selected = [],
  onSelect,
  onRowClick,
  emptyTitle = "No records found",
  emptyDescription,
  loading,
}: DataTableProps<T>) {
  const allSelected = data.length > 0 && selected.length === data.length;

  function toggleAll() {
    if (!onSelect) return;
    onSelect(allSelected ? [] : data.map((r) => r.id));
  }

  function toggleOne(id: string) {
    if (!onSelect) return;
    onSelect(
      selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id]
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 text-sm text-muted">
        Loading…
      </div>
    );
  }

  if (data.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          {onSelect && (
            <TableHead className="w-10">
              <Checkbox checked={allSelected} onCheckedChange={toggleAll} />
            </TableHead>
          )}
          {columns.map((col) => (
            <TableHead key={col.key} className={col.className}>
              {col.header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row) => (
          <TableRow
            key={row.id}
            className={onRowClick ? "cursor-pointer" : undefined}
            onClick={() => onRowClick?.(row)}
          >
            {onSelect && (
              <TableCell onClick={(e) => e.stopPropagation()}>
                <Checkbox
                  checked={selected.includes(row.id)}
                  onCheckedChange={() => toggleOne(row.id)}
                />
              </TableCell>
            )}
            {columns.map((col) => (
              <TableCell key={col.key} className={col.className}>
                {col.cell(row)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
