import { institutions } from "./institutions";
import type { Institution } from "./types";

/** 台 and 臺 are one character to the people who type them. */
export const foldTai = (text: string): string => text.replaceAll("台", "臺");

/** One spelling for matching, never for display. An ambiguous alias stays ambiguous. */
export function institutionKey(text: string): string {
  return foldTai(text.normalize("NFKC")).replace(/\s/gu, "").toLowerCase();
}

// Built at the first lookup: work at load time would keep the list in every bundle.
let index: ReadonlyMap<string, readonly Institution[]> | undefined;

function buildIndex(): ReadonlyMap<string, readonly Institution[]> {
  const byKey = new Map<string, Institution[]>();
  for (const item of institutions) {
    for (const name of [item.name, ...item.aliases]) {
      const key = institutionKey(name);
      const same = byKey.get(key);
      if (same) same.push(item);
      else byKey.set(key, [item]);
    }
  }
  return byKey;
}

/** The institutions that a whole official or short name means. Some short names mean more than one. */
export function findInstitutions(text: string): readonly Institution[] {
  index ??= buildIndex();
  return index.get(institutionKey(text)) ?? [];
}

/** The one institution that a name means. Other text, or a name of several, is nobody's. */
export function findInstitution(text: string): Institution | undefined {
  const found = findInstitutions(text);
  return found.length === 1 ? found[0] : undefined;
}
