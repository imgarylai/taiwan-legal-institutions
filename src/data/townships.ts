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
  [
    "臺南市",
    "新營區 鹽水區 白河區 柳營區 後壁區 東山區 麻豆區 下營區 六甲區 官田區 大內區 佳里區 學甲區 西港區 七股區 將軍區 北門區 新化區 善化區 新市區 安定區 山上區 玉井區 楠西區 南化區 左鎮區 仁德區 歸仁區 關廟區 龍崎區 永康區 東區 南區 北區 安南區 安平區 中西區",
    "2026-12-25",
  ],
  [
    "高雄市",
    "鹽埕區 鼓山區 左營區 楠梓區 三民區 新興區 前金區 苓雅區 前鎮區 旗津區 小港區 鳳山區 林園區 大寮區 大樹區 大社區 仁武區 鳥松區 岡山區 橋頭區 燕巢區 田寮區 阿蓮區 路竹區 湖內區 茄萣區 永安區 彌陀區 梓官區 旗山區 美濃區 六龜區 甲仙區 杉林區 內門區 茂林區 桃源區 那瑪夏區",
    "2026-12-25",
  ],
  [
    "新北市",
    "板橋區 三重區 中和區 永和區 新莊區 新店區 樹林區 鶯歌區 三峽區 淡水區 汐止區 瑞芳區 土城區 蘆洲區 五股區 泰山區 林口區 深坑區 石碇區 坪林區 三芝區 石門區 八里區 平溪區 雙溪區 貢寮區 金山區 萬里區 烏來區",
    "2026-12-25",
  ],
  [
    "宜蘭縣",
    "宜蘭市 羅東鎮 蘇澳鎮 頭城鎮 礁溪鄉 壯圍鄉 員山鄉 冬山鄉 五結鄉 三星鄉 大同鄉 南澳鄉",
    "2026-12-25",
  ],
  [
    "桃園市",
    "桃園區 中壢區 大溪區 楊梅區 蘆竹區 大園區 龜山區 八德區 龍潭區 平鎮區 新屋區 觀音區 復興區",
    "2026-12-25",
  ],
];
