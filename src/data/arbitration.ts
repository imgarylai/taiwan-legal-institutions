import type { Institution } from "../types";

// Arbitration institutions: the four that the Public Construction Commission lists, each with the
// address and telephone on its own site. A page that did not answer directly was read from an
// Internet Archive copy, of 2026 except where an entry says otherwise.

export const arbitration: readonly Institution[] = [
  {
    name: "中華民國仲裁協會",
    aliases: [],
    kind: "arbitration",
    address: "106臺北市大安區仁愛路四段376號14樓",
    phone: "(02)27078672",
    source: "https://www.arbitration.org.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "臺灣仲裁協會",
    aliases: [],
    kind: "arbitration",
    address: "110臺北市基隆路2段141、143號四樓",
    phone: "(02)2738-1667",
    source: "https://www.tcaa.org.tw/",
    checkedOn: "2026-12-26",
  },
  // The site lists this address as its second office; its first office is in 新北市中和區.
  {
    name: "中華工程仲裁協會",
    aliases: [],
    kind: "arbitration",
    address: "105臺北市松山區南京東路四段25號8樓",
    phone: "(02)8712-3368",
    source: "https://www.cciaa.org.tw/",
    checkedOn: "2026-12-26",
  },
];
