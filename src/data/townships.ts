// Every county and city with its townships and districts, from the Ministry of the Interior's National
// Land Surveying and Mapping Center (https://api.nlsc.gov.tw/other/ListTown1/<county code>, dataset https://data.gov.tw/dataset/102011). The date is when the
// county's row was last checked, and it becomes the `checkedOn` of its mediation committees.
export const townships: readonly (readonly [
  county: string,
  towns: string,
  checkedOn: string,
])[] = [
  [
    "臺北市",
    "松山區 信義區 大安區 中山區 中正區 大同區 萬華區 文山區 南港區 內湖區 士林區 北投區",
    "2026-12-25",
  ],
  [
    "臺中市",
    "中區 東區 南區 西區 北區 西屯區 南屯區 北屯區 豐原區 東勢區 大甲區 清水區 沙鹿區 梧棲區 后里區 神岡區 潭子區 大雅區 新社區 石岡區 外埔區 大安區 烏日區 大肚區 龍井區 霧峰區 太平區 大里區 和平區",
    "2026-12-25",
  ],
  ["基隆市", "中正區 七堵區 暖暖區 仁愛區 中山區 安樂區 信義區", "2026-12-25"],
];
