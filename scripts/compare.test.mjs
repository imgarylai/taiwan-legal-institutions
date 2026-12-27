import assert from "node:assert/strict";
import { test } from "node:test";
import {
  compareCourtList,
  compareHomepage,
  compareTowns,
  parseCounties,
  report,
  toText,
} from "./compare.mjs";

const SOURCE = "https://example.gov.tw/";
const messages = (result) => result.differences.map((d) => d.message);

// 頁面樣本節錄自 2026 年的官方頁面（含 Internet Archive 存檔），只留下比對會用到的部分。
const prison = {
  name: "法務部矯正署臺北監獄",
  address: "333221桃園市龜山區宏德新村2號",
  phone: "(03)3191119",
  source: SOURCE,
};
const prisonPage = {
  text: toText(`<title>法務部矯正署臺北監獄</title><script>var a = "<b>";</script>
    <p>333221&nbsp;桃園市龜山區宏德新村2號</p><p>總機電話：(03)3191119,(03)3191120</p>`),
};

test("地址與電話都相符時沒有差異", () => {
  const result = compareHomepage(prison, prisonPage);
  assert.deepEqual(result, { differences: [], unchecked: [] });
});

test("接受各網站的不同寫法", () => {
  for (const [name, address, phone, text] of [
    [
      "臺灣仲裁協會",
      "110臺北市基隆路2段141、143號四樓",
      "(02)2738-1667",
      "台灣仲裁協會 台北市 (110) 基隆路2段141、143號四樓 TEL:(02)2738-1667",
    ],
    [
      "臺灣苗栗地方檢察署",
      "360012苗栗市中正路1149號",
      "(037)353410",
      "臺灣苗栗地方檢察署 苗栗市中正路1149號 郵遞區號：360012 電話總機：037-353410",
    ],
    [
      "法務部矯正署花蓮看守所",
      "970018花蓮縣花蓮市美崙日新崗1號",
      "(03)8227252",
      "法務部矯正署花蓮看守所 970018花蓮市美崙日新崗1號 位置圖 機關總機：(03)8227252",
    ],
    [
      "法務部矯正署臺北女子看守所",
      "新北市土城區青雲路33號",
      "(02)22748959",
      "法務部矯正署臺北女子看守所 新北市土城區青雲路33號 郵遞區號：236013 總機〈02〉22748959",
    ],
  ]) {
    const item = { name, address, phone, source: SOURCE };
    assert.deepEqual(messages(compareHomepage(item, { text })), []);
  }
});

test("地址、郵遞區號或電話變更時回報", () => {
  for (const [from, to, field] of [
    ["宏德新村2號", "宏德新村3號", /找不到地址/],
    ["333221", "333222", /找不到地址/],
    ["(03)3191119", "(03)3191000", /找不到電話/],
  ]) {
    const text = prisonPage.text.replaceAll(from, to);
    const [message, ...rest] = messages(compareHomepage(prison, { text }));
    assert.match(message, field);
    assert.deepEqual(rest, []);
  }
});

test("連不上或不是該機關的頁面是「未檢查」，不是沒有變動", () => {
  for (const page of [{ error: "連不上" }, { text: "系統維護中" }]) {
    const result = compareHomepage(prison, page);
    assert.deepEqual(result.differences, []);
    assert.equal(result.unchecked.length, 1);
  }
});

const court = (name, address, phone) => ({ name, address, phone });
const courts = [
  court(
    "最高行政法院",
    "100006臺北市中正區重慶南路1段126巷1號",
    "(02)2311-3691",
  ),
  court("臺灣臺北地方法院", "100206臺北市中正區博愛路131號", "(02)2314-6871"),
  court(
    "臺灣臺北地方法院臺北簡易庭",
    "100006臺北市中正區重慶南路1段126巷1號",
    "(02)2314-3050",
  ),
];
const courtPage = `▍最高行政法院 聯絡地址：100006臺北市中正區重慶南路1段126巷1號 聯絡電話：(02)2311-3691
  ▍法官學院 聯絡地址：111044臺北市士林區福國路103號 聯絡電話：(02)8866-4433
  ▍臺灣臺北地方法院 聯絡地址：100206臺北市中正區博愛路131號 聯絡電話：(02)2314-6871
  所轄簡易庭所在地 臺北簡易庭 聯絡地址：100006臺北市中正區重慶南路1段126巷1號 聯絡電話：(02)2314-3050`;
const checkCourts = (text, list = courts) =>
  messages(compareCourtList(list, SOURCE, { text }));

test("法院資訊頁相符時沒有差異，也不把法官學院當成法院", () => {
  assert.deepEqual(checkCourts(courtPage), []);
});

test("法院搬走後，舊地址仍有別的機關使用也要回報", () => {
  const moved = courtPage.replace("重慶南路1段126巷1號", "新路1號");
  assert.deepEqual(checkCourts(moved), [
    "最高行政法院：頁面上找不到地址「100006臺北市中正區重慶南路1段126巷1號」",
  ]);
});

test("回報頁面上新增與缺少的法院與簡易庭", () => {
  assert.deepEqual(checkCourts(courtPage, courts.slice(0, 2)), [
    "臺灣臺北地方法院臺北簡易庭：頁面上有，資料裡沒有",
  ]);
  assert.deepEqual(checkCourts(courtPage, courts.slice(1)), [
    "最高行政法院：頁面上有，資料裡沒有",
  ]);
  assert.deepEqual(checkCourts(courtPage.replace(/^.*\n/, "")), [
    "最高行政法院：頁面上沒有這個機關",
  ]);
});

test("法院資訊頁連不上或內容不對是「未檢查」", () => {
  for (const page of [{ error: "連不上" }, { text: "查無資料" }]) {
    const result = compareCourtList(courts, SOURCE, page);
    assert.deepEqual(result.differences, []);
    assert.equal(result.unchecked.length, 1);
  }
});

const towns = (...names) => ({
  text: `<townItems>${names.map((name) => `<townItem><towncode01>I01</towncode01><townname>${name}</townname></townItem>`).join("\n")}</townItems>`,
});
const known = ["嘉義市東區", "嘉義市西區", "嘉義縣太保市"];

test("只比對該縣市，回報新增與缺少的鄉鎮市區", () => {
  const check = (page) => messages(compareTowns(known, "嘉義市", SOURCE, page));
  assert.deepEqual(check(towns("東區", "西區")), []);
  assert.deepEqual(check(towns("東區", "南區")), [
    "嘉義市西區：官方清單沒有",
    "嘉義市南區：官方清單有，資料裡沒有",
  ]);
});

test("鄉鎮市區連不上或回傳空清單是「未檢查」", () => {
  for (const page of [{ error: "連不上" }, towns()]) {
    const result = compareTowns(known, "嘉義市", SOURCE, page);
    assert.deepEqual(result.differences, []);
    assert.equal(result.unchecked.length, 1);
  }
});

test("讀出縣市代碼", () => {
  const xml = `<countyItem><countycode>B</countycode><countyname>台中市</countyname>
    <countycode01>66000</countycode01></countyItem>`;
  assert.deepEqual(parseCounties(xml), [{ code: "B", county: "臺中市" }]);
});

test("報告分開列出差異與未檢查", () => {
  const text = report([
    compareHomepage({ ...prison, phone: "(03)1111111" }, prisonPage),
    compareHomepage(prison, { error: "HTTP 503" }),
  ]);
  assert.match(text, /比對了 1 個官方頁面，另有 1 個未檢查/);
  assert.match(text, /找不到電話「\(03\)1111111」/);
  assert.match(text, /HTTP 503/);
});
