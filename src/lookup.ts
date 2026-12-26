import { institutions } from "./institutions";
import type { Institution } from "./types";

/** 打字的人把「台」和「臺」當同一個字。 */
export const foldTai = (text: string): string => text.replaceAll("台", "臺");

/** 比對用的統一寫法，不可用於顯示。指向多個機關的簡稱仍然指向多個。 */
export function institutionKey(text: string): string {
  return foldTai(text.normalize("NFKC")).replace(/\s/gu, "").toLowerCase();
}

// 第一次查詢時才建立：載入時就做事，會讓清單留在每一個打包結果裡。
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

/** 完整的正式名稱或簡稱所指的機關。有些簡稱指向多個。 */
export function findInstitutions(text: string): readonly Institution[] {
  index ??= buildIndex();
  return index.get(institutionKey(text)) ?? [];
}

/** 名稱唯一所指的機關。查無，或指向多個，都回傳 undefined。 */
export function findInstitution(text: string): Institution | undefined {
  const found = findInstitutions(text);
  return found.length === 1 ? found[0] : undefined;
}
