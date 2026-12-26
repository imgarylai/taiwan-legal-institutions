import type { CorrectionalFacility } from "../types";

// Which facilities: the prisons and detention centres in the list of its sites published by the
// Agency of Corrections, Ministry of Justice (https://data.gov.tw/dataset/62719). Addresses and
// main telephones: each facility's own home page, read from an Internet Archive copy because the
// sites did not answer directly, of 2026 except where an entry says otherwise. Addresses are kept
// as the page states them, with 臺, without spaces or brackets, and with 花蓮縣 added where the page
// starts at 花蓮市.
//
// A list of their own and not a kind of `Institution`: they hold people and do not hear or handle
// matters, so a lookup of where a matter goes never offers one.

export const correctionalFacilities: readonly CorrectionalFacility[] = [
  {
    name: "法務部矯正署臺北監獄",
    address: "333221桃園市龜山區宏德新村2號",
    phone: "(03)3191119",
    source: "https://www.tpp.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署桃園監獄",
    address: "330032桃園市桃園區文中里8鄰延壽街158號",
    phone: "(03)360-3612",
    source: "https://www.typ.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署桃園女子監獄",
    address: "325203桃園市龍潭區富林里中正路三林段617號",
    phone: "(03)480-7959",
    source: "https://www.tyw.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署新竹監獄",
    address: "300192新竹市延平路一段108號",
    phone: "(03)5222577",
    source: "https://www.scp.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署臺中監獄",
    address: "408287臺中市南屯區培德路9號",
    phone: "(04)23891296",
    source: "https://www.tcp.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署臺中女子監獄",
    address: "408288臺中市南屯區培德路9之3號",
    phone: "(04)23840936",
    source: "https://www.tcw.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署彰化監獄",
    address: "526019彰化縣二林鎮二溪路三段240號",
    phone: "(04)8964800",
    source: "https://www.chp.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署雲林監獄",
    address: "632205雲林縣虎尾鎮仁愛新村1號",
    phone: "(05)6339660",
    source: "https://www.ulp.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署雲林第二監獄",
    address: "632206雲林縣虎尾鎮建國里建國四村5之18號",
    phone: "(05)6362788",
    source: "https://www.ulp2.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署嘉義監獄",
    address: "611001嘉義縣鹿草鄉豊稠村維新新村1號",
    phone: "(05)362-1865",
    source: "https://www.cyp.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署臺南監獄",
    address: "711208臺南市歸仁區武東里明德新村1號",
    phone: "(06)2781116",
    source: "https://www.tnp.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署臺南第二監獄",
    address: "734005臺南市六甲區甲東里曾文街161號",
    phone: "(06)6987797",
    source: "https://www.tn2p.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  // Read from an Internet Archive copy of 2025.
  {
    name: "法務部矯正署明德外役監獄",
    address: "743001臺南市山上區玉峰里明德山莊1號",
    phone: "(06)5783498",
    source: "https://www.mtp.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署高雄監獄",
    address: "831201高雄市大寮區仁德新村1號",
    phone: "(07)788-2548",
    source: "https://www.ksp.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署高雄第二監獄",
    address: "824004高雄市燕巢區正德新村一號",
    phone: "(07)6152646",
    source: "https://www.ksd.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署高雄女子監獄",
    address: "831202高雄市大寮區淑德新村1號",
    phone: "(07)792-0586",
    source: "https://www.ksw.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署屏東監獄",
    address: "911162屏東縣竹田鄉永豐村7鄰義永路12號",
    phone: "(08)7785438",
    source: "https://www.ptp.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署臺東監獄",
    address: "950264臺東縣臺東市興安路二段642號",
    phone: "(089)224711",
    source: "https://www.ttp.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署花蓮監獄",
    address: "973275花蓮縣吉安鄉干城村吉安路6段700號",
    phone: "(03)8521141",
    source: "https://www.hlp.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署自強外役監獄",
    address: "976007花蓮縣光復鄉大全村建國路1段自強新村1號",
    phone: "(03)8703914",
    source: "https://www.jcp.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署宜蘭監獄",
    address: "266006宜蘭縣三星鄉拱照村三星路三段365巷安農新邨1號",
    phone: "(03)9894166",
    source: "https://www.ilp.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署基隆監獄",
    address: "201005基隆市信義區東光路199號",
    phone: "(02)2465-1146",
    source: "https://www.klp.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署澎湖監獄",
    address: "885005澎湖縣湖西鄉鼎灣村1之1號",
    phone: "(06)921-1151",
    source: "https://www.php.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署綠島監獄",
    address: "951202臺東縣綠島鄉中寮村192號",
    phone: "(089)672502",
    source: "https://www.gip.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署金門監獄",
    address: "金門縣金湖鎮復興路1-5號",
    phone: "(082)332283",
    source: "https://www.kmp.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署八德外役監獄",
    address: "334008桃園市八德區懷德街100號",
    phone: "(03)3299115",
    source: "https://www.bdo.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署武陵外役監獄",
    address: "955203臺東縣鹿野鄉瑞豐村永嶺路270號",
    phone: "(089)581014",
    source: "https://www.wlp.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署泰源監獄",
    address: "959102臺東縣東河鄉北源村清溪32號",
    phone: "(089)891743",
    source: "https://www.tuv.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署東成監獄",
    address: "954201臺東縣卑南鄉美農村18鄰班鳩1號",
    phone: "(089)570747",
    source: "https://www.dcv.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署臺北看守所",
    address: "236201新北市土城區立德路2號",
    phone: "(02)2261-1711",
    source: "https://www.tpd.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署臺北女子看守所",
    address: "新北市土城區青雲路33號",
    phone: "(02)22748959",
    source: "https://www.sld.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
  {
    name: "法務部矯正署新竹看守所",
    address: "300192新竹市延平路一段110號",
    phone: "(03)5222083",
    source: "https://www.scd.moj.gov.tw/",
    checkedOn: "2026-12-26",
  },
];
