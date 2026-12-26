import type { Institution } from "../types";

// Courts and summary courts: official name, address and telephone from the Judicial Yuan page of
// court information, updated 115-08-25; 憲法法庭 from its own site. A page that did not answer directly
// was read from an Internet Archive copy of 2026.
//
// `appealsTo` is where an appeal from here usually goes, only where the court and its area leave
// one answer. An appeal from a summary court stays in its district court, so it names no court.

const courtPage = "https://www.judicial.gov.tw/tw/np-1889-1.html";

export const courts: readonly Institution[] = [
  {
    name: "臺灣臺北地方法院",
    aliases: ["北院", "臺北地院", "臺北地方法院"],
    kind: "court",
    level: 1,
    address: "100206臺北市中正區博愛路131號",
    phone: "(02)2314-6871",
    source: courtPage,
    checkedOn: "2026-12-26",
    appealsTo: "臺灣高等法院",
  },
  {
    name: "臺灣臺北地方法院臺北簡易庭",
    aliases: ["臺北簡易庭"],
    kind: "court",
    level: 1,
    address: "100006臺北市中正區重慶南路1段126巷1號",
    phone: "(02)2314-3050",
    source: courtPage,
    checkedOn: "2026-12-26",
  },
  {
    name: "臺灣臺北地方法院新店簡易庭",
    aliases: ["新店簡易庭"],
    kind: "court",
    level: 1,
    address: "231204新北市新店區中興路1段248號",
    phone: "(02)8919-3866",
    source: courtPage,
    checkedOn: "2026-12-26",
  },
  {
    name: "臺灣士林地方法院",
    aliases: ["士院", "士林地院", "士林地方法院"],
    kind: "court",
    level: 1,
    address: "111035臺北市士林區士東路190號",
    phone: "(02)2831-2321",
    source: courtPage,
    checkedOn: "2026-12-26",
    appealsTo: "臺灣高等法院",
  },
  {
    name: "臺灣士林地方法院士林簡易庭",
    aliases: ["士林簡易庭"],
    kind: "court",
    level: 1,
    address: "111062臺北市士林區重慶北路4段2號",
    phone: "(02)2813-1289",
    source: courtPage,
    checkedOn: "2026-12-26",
  },
  {
    name: "臺灣士林地方法院內湖簡易庭",
    aliases: ["內湖簡易庭"],
    kind: "court",
    level: 1,
    address: "114020臺北市內湖區民權東路6段91號",
    phone: "(02)2791-1521",
    source: courtPage,
    checkedOn: "2026-12-26",
  },
  {
    name: "臺灣新北地方法院",
    aliases: ["新北院", "新北地院", "新北地方法院"],
    kind: "court",
    level: 1,
    address: "236202新北市土城區金城路2段249號",
    phone: "(02)2261-6714",
    source: courtPage,
    checkedOn: "2026-12-26",
    appealsTo: "臺灣高等法院",
  },
  {
    name: "臺灣新北地方法院板橋簡易庭",
    aliases: ["板橋簡易庭"],
    kind: "court",
    level: 1,
    address: "220223新北市板橋區民生路1段30巷1號",
    phone: "(02)2961-7322",
    source: courtPage,
    checkedOn: "2026-12-26",
  },
  {
    name: "臺灣新北地方法院三重簡易庭",
    aliases: ["三重簡易庭"],
    kind: "court",
    level: 1,
    address: "241040新北市三重區重新路3段145號",
    phone: "(02)2971-0166",
    source: courtPage,
    checkedOn: "2026-12-26",
  },
  {
    name: "臺灣桃園地方法院",
    aliases: ["桃院", "桃園地院", "桃園地方法院"],
    kind: "court",
    level: 1,
    address: "330060桃園市桃園區正光路888號",
    phone: "(03)339-6100",
    source: courtPage,
    checkedOn: "2026-12-26",
    appealsTo: "臺灣高等法院",
  },
];
