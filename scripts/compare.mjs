// 比對收錄的資料與官方頁面。這裡只有純函式，下載與輸出在 check-updates.mjs。
//
// 頁面用 { text } 表示，連不上時是 { error }。結果分兩種：
// - differences：頁面讀到了，但和收錄的資料不同。
// - unchecked：頁面沒讀到，或讀到的不是預期的頁面，因此不知道有沒有變動。

const COURT_NAME = /(?:法院|分院|簡易庭)$/;

const ENTITIES = { nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"' };

/** HTML 轉成純文字，標籤之間以一個空白隔開。 */
export function toText(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x([\da-f]+);/gi, (_, hex) => String.fromCodePoint(`0x${hex}`))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(code))
    .replace(/&(\w+);/g, (entity, name) => ENTITIES[name] ?? entity)
    .replace(/\s+/g, " ")
    .trim();
}

/** 去掉各網站寫法的差異：全形、台與臺、空白、括號、連字號。 */
function compact(text) {
  return text
    .normalize("NFKC")
    .replaceAll("台", "臺")
    .replace(/[\s()〈〉\-‐–—]/g, "");
}

/** 官網可能把郵遞區號寫在縣市後面或整個地址後面，或省略縣市。 */
function addressForms(address) {
  const [, zip, county, rest] = /^(\d*)(..[市縣])(.*)$/.exec(compact(address));
  return [
    zip + county + rest,
    county + zip + rest,
    `${county}${rest}郵遞區號:${zip}`,
    zip + rest,
  ];
}

/** 一筆資料的地址與電話是否都在這段文字裡，回傳對不上的欄位。 */
function compareFields(item, text) {
  const page = compact(text);
  const missing = [];
  if (!addressForms(item.address).some((form) => page.includes(form))) {
    missing.push(`地址「${item.address}」`);
  }
  if (!page.includes(compact(item.phone))) {
    missing.push(`電話「${item.phone}」`);
  }
  return missing.map((field) => `${item.name}：頁面上找不到${field}`);
}

/** 只有一個機關的官網首頁。 */
export function compareHomepage(item, page) {
  if (page.error) return unchecked(item.name, item.source, page.error);
  // 驗證碼、維護公告等頁面也會回 200；沒有機關名稱就不能據以判斷資料有誤。
  if (!compact(page.text).includes(compact(item.name))) {
    return unchecked(item.name, item.source, "頁面上沒有機關名稱");
  }
  return found(compareFields(item, page.text), item.source);
}

/**
 * 司法院的法院資訊頁：每個法院以「▍名稱」開頭，所轄簡易庭列在同一段，各自接著「聯絡地址」。
 * 只在該法院自己的段落裡比對，否則搬走後的舊地址可能因為別的機關還在用而沒被發現。
 */
export function compareCourtList(courts, source, page) {
  if (page.error) return unchecked("法院與簡易庭", source, page.error);

  const listed = new Map();
  for (const section of page.text.split("▍").slice(1)) {
    const court = compact(/^\s*(\S+)/.exec(section)[1]);
    const parts = section.split(/(\S+)\s+聯絡地址/);
    if (COURT_NAME.test(court)) listed.set(court, parts.slice(0, 3).join(" "));
    for (let i = 1; i < parts.length; i += 2) {
      const branch = compact(parts[i]);
      if (branch.endsWith("簡易庭")) listed.set(court + branch, parts[i + 1]);
    }
    // 和法院同址的簡易庭只在段落裡提到名稱。
    for (const { name } of courts) {
      const branch = name.startsWith(court) ? name.slice(court.length) : "";
      if (branch && !listed.has(name) && compact(section).includes(branch)) {
        listed.set(name, section);
      }
    }
  }
  if (!courts.some(({ name }) => listed.has(name))) {
    return unchecked("法院與簡易庭", source, "頁面上沒有任何收錄的法院");
  }

  const names = new Set(courts.map(({ name }) => name));
  return found(
    [
      ...courts.flatMap((court) =>
        listed.has(court.name)
          ? compareFields(court, listed.get(court.name))
          : [`${court.name}：頁面上沒有這個機關`],
      ),
      ...[...listed.keys()]
        .filter((name) => !names.has(name))
        .map((name) => `${name}：頁面上有，資料裡沒有`),
    ],
    source,
  );
}

const cells = (xml, tag) =>
  [...xml.matchAll(new RegExp(`<${tag}>([^<]*)</${tag}>`, "g"))].map(
    ([, value]) => compact(value),
  );

/** 國土測繪中心的縣市清單，轉成 [{ code, county }]。 */
export function parseCounties(xml) {
  const names = cells(xml, "countyname");
  return cells(xml, "countycode").map((code, i) => ({
    code,
    county: names[i],
  }));
}

/** 一個縣市的鄉鎮市區。`names` 是收錄的所有「縣市＋鄉鎮市區」。 */
export function compareTowns(names, county, source, page) {
  if (page.error) {
    return unchecked(`${county}的鄉鎮市區`, source, page.error);
  }
  const listed = cells(page.text, "townname").map((town) => county + town);
  // 縣市代碼不對時，這個服務回傳空清單而不是錯誤。
  if (listed.length === 0) {
    return unchecked(`${county}的鄉鎮市區`, source, "回傳空清單");
  }
  const known = names.filter((name) => name.startsWith(county));
  return found(
    [
      ...known
        .filter((name) => !listed.includes(name))
        .map((name) => `${name}：官方清單沒有`),
      ...listed
        .filter((name) => !known.includes(name))
        .map((name) => `${name}：官方清單有，資料裡沒有`),
    ],
    source,
  );
}

export function unchecked(what, source, reason) {
  return { differences: [], unchecked: [{ what, source, reason }] };
}

export function found(messages, source) {
  return {
    differences: messages.map((message) => ({ message, source })),
    unchecked: [],
  };
}

/** 把所有結果寫成一份 Markdown 報告。 */
export function report(results) {
  const differences = results.flatMap((result) => result.differences);
  const skipped = results.flatMap((result) => result.unchecked);
  const checked = results.length - skipped.length;
  const list = (lines) => (lines.length > 0 ? lines.join("\n") : "無");
  return `比對了 ${checked} 個官方頁面，另有 ${skipped.length} 個未檢查。

## 差異

${list(differences.map((d) => `- ${d.message}（[官方頁面](${d.source})）`))}

這是程式比對的結果，也可能只是頁面改版或寫法不同。請讀過官方頁面再修改資料，步驟見 CONTRIBUTING.md。

## 未檢查

以下頁面沒有讀到，**不代表沒有變動**。

${list(skipped.map((u) => `- [${u.what}](${u.source})：${u.reason}`))}
`;
}
