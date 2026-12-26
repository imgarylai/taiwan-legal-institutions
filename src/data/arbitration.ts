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
];
