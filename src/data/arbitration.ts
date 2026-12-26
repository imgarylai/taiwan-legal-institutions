import type { Institution } from "../types";

// 仲裁機構：行政院公共工程委員會所列的四個，地址與電話取自各機構官網。官網無法直接連線的頁面，
// 讀的是 Internet Archive 存檔；除該筆另有註明外，是 2026 年的存檔。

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
  // 官網將這個地址列為第二辦公室；第一辦公室在新北市中和區。
  {
    name: "中華工程仲裁協會",
    aliases: [],
    kind: "arbitration",
    address: "105臺北市松山區南京東路四段25號8樓",
    phone: "(02)8712-3368",
    source: "https://www.cciaa.org.tw/",
    checkedOn: "2026-12-26",
  },
  // 官網無法連線，也沒有 2026 年的存檔：地址與電話取自 2024-04-15 的存檔。
  {
    name: "中華不動產仲裁協會",
    aliases: [],
    kind: "arbitration",
    address: "104臺北市中山區松江路152號13樓",
    phone: "(02)2729-7171",
    source: "http://www.creaa-wks.org.tw/homeweb/index.php",
    checkedOn: "2026-12-26",
  },
];
