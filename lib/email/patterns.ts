import type { PatternType } from "@/lib/types/database";
import { PATTERN_TYPES } from "@/lib/types/database";

export interface PatternInput {
  firstName: string;
  lastName: string;
  domain: string;
}

function normalize(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z]/g, "");
}

export function applyPattern(
  pattern: PatternType,
  { firstName, lastName, domain }: PatternInput
): string | null {
  const f = normalize(firstName);
  const l = normalize(lastName);
  if (!f || !l || !domain) return null;

  const local = (() => {
    switch (pattern) {
      case "first.last":
        return `${f}.${l}`;
      case "firstlast":
        return `${f}${l}`;
      case "flast":
        return `${f[0]}${l}`;
      case "first":
        return f;
      case "first_last":
        return `${f}_${l}`;
      case "last.first":
        return `${l}.${f}`;
      case "lastfirst":
        return `${l}${f}`;
      case "f.last":
        return `${f[0]}.${l}`;
      case "firstl":
        return `${f}${l[0]}`;
      default:
        return null;
    }
  })();

  if (!local) return null;
  return `${local}@${domain.toLowerCase()}`;
}

export function detectPatternFromEmail(
  email: string,
  firstName: string,
  lastName: string
): PatternType {
  const local = email.split("@")[0]?.toLowerCase() ?? "";
  const f = normalize(firstName);
  const l = normalize(lastName);
  if (!f || !l) return "unknown";

  const checks: [PatternType, string][] = [
    ["first.last", `${f}.${l}`],
    ["firstlast", `${f}${l}`],
    ["flast", `${f[0]}${l}`],
    ["first", f],
    ["first_last", `${f}_${l}`],
    ["last.first", `${l}.${f}`],
    ["lastfirst", `${l}${f}`],
    ["f.last", `${f[0]}.${l}`],
    ["firstl", `${f}${l[0]}`],
  ];

  for (const [pattern, expected] of checks) {
    if (local === expected) return pattern;
  }
  return "unknown";
}

export function generateCandidates(input: PatternInput): { email: string; pattern: PatternType }[] {
  const candidates: { email: string; pattern: PatternType }[] = [];
  const seen = new Set<string>();

  for (const pattern of PATTERN_TYPES) {
    if (pattern === "unknown") continue;
    const email = applyPattern(pattern, input);
    if (email && !seen.has(email)) {
      seen.add(email);
      candidates.push({ email, pattern });
    }
  }
  return candidates;
}

export function extractEmailsFromText(text: string, domain?: string): string[] {
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const matches = text.match(emailRegex) ?? [];
  const unique = [...new Set(matches.map((e) => e.toLowerCase()))];
  if (domain) {
    return unique.filter((e) => e.endsWith(`@${domain.toLowerCase()}`));
  }
  return unique;
}
