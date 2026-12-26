import type { Institution } from "../types";

// Prosecutors' offices: official name from the Ministry of Justice, address and main telephone from
// the office's own home page. A page that did not answer directly was read from an Internet Archive
// copy of 2026.

export const prosecutors: readonly Institution[] = [
  {
    name: "臺灣臺北地方檢察署",
    aliases: ["北檢", "臺北地檢署", "臺北地檢", "臺北地方檢察署"],
    kind: "prosecutors",
    level: 1,
    address: "100206臺北市中正區博愛路131號",
    phone: "(02)2314-6881",
    source: "https://www.tpc.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "臺灣士林地方檢察署",
    aliases: ["士檢", "士林地檢署", "士林地檢", "士林地方檢察署"],
    kind: "prosecutors",
    level: 1,
    address: "111035臺北市士林區士東路190號",
    phone: "(02)28331911",
    source: "https://www.slc.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "臺灣新北地方檢察署",
    aliases: ["新北檢", "新北地檢署", "新北地檢", "新北地方檢察署"],
    kind: "prosecutors",
    level: 1,
    address: "236203新北市土城區金城路二段249號",
    phone: "(02)2261-6192",
    source: "https://www.pcc.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "臺灣桃園地方檢察署",
    aliases: ["桃檢", "桃園地檢署", "桃園地檢", "桃園地方檢察署"],
    kind: "prosecutors",
    level: 1,
    address: "330060桃園市桃園區正光路898號",
    phone: "(03)216-0123",
    source: "https://www.tyc.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "臺灣新竹地方檢察署",
    aliases: ["竹檢", "新竹地檢署", "新竹地檢", "新竹地方檢察署"],
    kind: "prosecutors",
    level: 1,
    address: "302050新竹縣竹北市興隆路2段161號",
    phone: "(03)6677999",
    source: "https://www.scc.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "臺灣苗栗地方檢察署",
    aliases: ["苗檢", "苗栗地檢署", "苗栗地檢", "苗栗地方檢察署"],
    kind: "prosecutors",
    level: 1,
    address: "360012苗栗市中正路1149號",
    phone: "(037)353410",
    source: "https://www.mlc.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "臺灣臺中地方檢察署",
    aliases: ["中檢", "臺中地檢署", "臺中地檢", "臺中地方檢察署"],
    kind: "prosecutors",
    level: 1,
    address: "403601臺中市西區自由路1段91號",
    phone: "(04)2223-2311",
    source: "https://www.tcc.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
];
