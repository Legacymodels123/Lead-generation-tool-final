import Papa from "papaparse";

export function toCSV<T extends Record<string, unknown>>(
  rows: T[],
  headers?: string[]
): string {
  if (rows.length === 0) return "";
  const cols = headers ?? Object.keys(rows[0]);
  return Papa.unparse({
    fields: cols,
    data: rows.map((row) => cols.map((h) => row[h] ?? "")),
  });
}

export function parseCSV<T extends Record<string, string>>(
  content: string
): T[] {
  const result = Papa.parse<T>(content, {
    header: true,
    skipEmptyLines: true,
  });
  if (result.errors.length > 0) {
    throw new Error(result.errors.map((e) => e.message).join(", "));
  }
  return result.data;
}
