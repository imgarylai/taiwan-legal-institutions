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
];
