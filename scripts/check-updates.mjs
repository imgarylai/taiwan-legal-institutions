// 下載官方頁面並和 dist 裡的資料比對，先執行 pnpm run build。只回報差異，不修改資料。
//
// 用法：node scripts/check-updates.mjs [報告檔]
// 有差異時，在 GitHub Actions 中輸出 differences=true。一個頁面都沒讀到時以錯誤結束。
import { appendFile, writeFile } from "node:fs/promises";
import { correctionalFacilities, institutions } from "../dist/index.mjs";
import {
  compareCourtList,
  compareHomepage,
  compareTowns,
  found,
  parseCounties,
  report,
  toText,
  unchecked,
} from "./compare.mjs";

const TOWNS = "https://api.nlsc.gov.tw/other";
const CONCURRENCY = 12;

async function download(url) {
  try {
    const response = await fetch(url, {
      signal: globalThis.AbortSignal.timeout(45_000),
    });
    if (!response.ok) return { error: `HTTP ${response.status}` };
    return { text: await response.text() };
  } catch (error) {
    return { error: `連不上（${error.cause?.code ?? error.name}）` };
  }
}

async function downloadText(url) {
  const page = await download(url);
  return page.error ? page : { text: toText(page.text) };
}

const bySource = Map.groupBy(
  [...institutions, ...correctionalFacilities].filter((item) => item.address),
  (item) => item.source,
);
const suffix = "調解委員會";
const towns = institutions
  .filter((item) => item.kind === "mediation")
  .map((item) => item.name.slice(0, -suffix.length));

const tasks = [...bySource].map(([source, items]) => async () => {
  const page = await downloadText(source);
  return items.length === 1
    ? compareHomepage(items[0], page)
    : compareCourtList(items, source, page);
});

const countyList = `${TOWNS}/ListCounty`;
const countyPage = await download(countyList);
const counties = countyPage.error ? [] : parseCounties(countyPage.text);
if (counties.length === 0) {
  const reason = countyPage.error ?? "回傳空清單";
  tasks.push(async () => unchecked("鄉鎮市區清單", countyList, reason));
} else {
  const names = counties.map(({ county }) => county);
  const orphans = towns.filter(
    (town) => !names.some((county) => town.startsWith(county)),
  );
  tasks.push(async () =>
    found(
      orphans.map((town) => `${town}：官方清單沒有這個縣市`),
      countyList,
    ),
  );
  for (const { code, county } of counties) {
    const source = `${TOWNS}/ListTown1/${code}`;
    tasks.push(async () =>
      compareTowns(towns, county, source, await download(source)),
    );
  }
}

const results = [];
const queue = tasks.entries();
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    for (const [index, task] of queue) results[index] = await task();
  }),
);

const text = report(results);
console.log(text);
if (process.argv[2]) await writeFile(process.argv[2], text);
if (process.env.GITHUB_OUTPUT) {
  const differs = results.some((result) => result.differences.length > 0);
  await appendFile(process.env.GITHUB_OUTPUT, `differences=${differs}\n`);
}
if (results.every((result) => result.unchecked.length > 0)) {
  throw new Error("一個官方頁面都沒讀到");
}
