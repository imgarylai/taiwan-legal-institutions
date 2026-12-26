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
];
