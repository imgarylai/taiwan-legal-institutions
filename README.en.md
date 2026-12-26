# Taiwan Legal Institutions

Taiwan's courts (with summary courts), prosecutors' offices, arbitration institutions, township mediation committees, prisons and detention centres: official names, short names, addresses, telephone numbers, instance and usual appeal court, with lookup by full or short name. Plain data and functions, no framework, usable on a server and in a browser.

[![CI](https://github.com/imgarylai/taiwan-legal-institutions/actions/workflows/test.yml/badge.svg)](https://github.com/imgarylai/taiwan-legal-institutions/actions/workflows/test.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[繁體中文](README.md)

## Every entry can be traced

- **A source and a date:** each entry names the official page it was checked against (`source`) and when (`checkedOn`).
- **A history:** every change is a git commit whose message cites the official page. When, what and on what authority stay on record.
- **Looking back:** after an institution moves, is renamed or changes its number, what this project recorded before is still there.

```bash
git blame src/data/courts.ts             # the commit that last changed each line
git log -p -- src/data/courts.ts         # every change to the courts
git log -p -S "博愛路131號" -- src/data  # when an address appeared and disappeared
```

The record starts when this project did, in December 2026; earlier changes are not in it.

## Read this first

- **This is not an official directory.** Check important filings, service and deadlines with the authority itself.
- **Mediation committees are not copied from a directory.** They are derived from the Township and City Mediation Act (鄉鎮市調解條例: one committee per township or district) and the list of townships, so they **have no address or telephone**.
- **Many addresses and telephone numbers were read from Internet Archive copies**, because the official sites did not answer directly, and may be out of date. This is true of every prison and detention centre.
- **`appealsTo` is only where an appeal usually goes. It is not legal advice.** It is set only where the court and its area leave one answer; a missing value does not mean there is no appeal. The actual court of appeal depends on the kind of case and of decision.

## Installation

The package is not published to npm yet.

```bash
npm install taiwan-legal-institutions
```

## Usage

```typescript
import {
  findInstitution,
  findInstitutions,
  institutionKey,
  foldTai,
  institutions,
  correctionalFacilities,
} from "taiwan-legal-institutions";

findInstitution("台北地院")?.name; // "臺灣臺北地方法院"
findInstitution("北檢")?.name; // "臺灣臺北地方檢察署"

// A short name of several institutions: findInstitutions lists them all, findInstitution does not guess
findInstitutions("中山區調解會").map((item) => item.name);
// ["臺北市中山區調解委員會", "基隆市中山區調解委員會"]
findInstitution("中山區調解會"); // undefined

foldTai("台中"); // "臺中"
institutionKey("台 北　地院"); // "臺北地院"

institutions.filter((item) => item.kind === "court"); // 78 courts and summary courts
correctionalFacilities.length; // 41
```

Matching treats 台 and 臺 as the same, applies Unicode NFKC, and ignores spaces and letter case. Only a whole official or short name matches; there is no partial search.

### API

| Name                     | Description                                                                        |
| ------------------------ | ---------------------------------------------------------------------------------- |
| `institutions`           | Courts, prosecutors' offices, arbitration institutions, mediation committees (480) |
| `correctionalFacilities` | Prisons and detention centres (41)                                                 |
| `findInstitutions(text)` | Every institution that a full or short name means                                  |
| `findInstitution(text)`  | The one institution a name means; `undefined` for none or several                  |
| `institutionKey(text)`   | The normalised string used for matching, never for display                         |
| `foldTai(text)`          | Writes 台 as 臺                                                                    |
| `Institution`            | Type                                                                               |
| `CorrectionalFacility`   | Type                                                                               |

```typescript
type Institution = {
  name: string; // official name
  aliases: readonly string[]; // short names
  kind: "court" | "prosecutors" | "arbitration" | "mediation";
  level?: 1 | 2 | 3; // district, high, supreme; courts and prosecutors' offices only
  address?: string; // mediation committees have none
  phone?: string; // main number, (area)number; mediation committees have none
  source: string; // the page the entry was checked against
  checkedOn: string; // YYYY-MM-DD
  appealsTo?: string; // usual court of appeal
};

type CorrectionalFacility = {
  name: string;
  address: string;
  phone: string;
  source: string;
  checkedOn: string;
};
```

Prisons and detention centres are places that hold people, not bodies that hear or handle a matter, so they are a list of their own and a lookup of where a matter goes never offers one. A bundler can leave out the list you do not import (tree-shaking).

## Sources

| Data                       | Source                                                                                                                                                                                                      | Checked    |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| Courts and summary courts  | [Judicial Yuan, court information](https://www.judicial.gov.tw/tw/np-1889-1.html) (updated 115-08-25, that is 2026-08-25)                                                                                   | 2026-12-26 |
| Constitutional Court       | [Constitutional Court site](https://cons.judicial.gov.tw/)                                                                                                                                                  | 2026-12-26 |
| Prosecutors' offices       | Names: Ministry of Justice; addresses and telephones: each office's own site (`www.<office>.moj.gov.tw`)                                                                                                    | 2026-12-26 |
| Arbitration institutions   | The four listed by the Public Construction Commission (行政院公共工程委員會); addresses and telephones: each institution's own site                                                                         | 2026-12-26 |
| Mediation committees       | [Township and City Mediation Act](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0020003) and the [township list of the National Land Surveying and Mapping Center](https://data.gov.tw/dataset/102011) | 2026-12-25 |
| Prisons, detention centres | List: [Agency of Corrections sites](https://data.gov.tw/dataset/62719); addresses and telephones: Internet Archive copies of each facility's own site                                                       | 2026-12-26 |

Every entry carries its own `source` and `checkedOn` (a mediation committee's date is that of the township list).

The terms of use of each source are in [DATA_SOURCES.md](DATA_SOURCES.md). Most government sites and datasets are under the Open Government Data License, which **requires attribution**; no licence was found for the four arbitration institutions. The MIT licence covers the code of this project; rights in the data remain as each source states.

### Attribution

Keep this statement when you redistribute the data or make something derived from it:

```text
司法院 2026 司法院全球資訊網
憲法法庭 2026 憲法法庭全球資訊網
法務部 2026 法務部全球資訊網
法務部 2026 全國法規資料庫
法務部矯正署 2026 矯正機關全球資訊網連結資訊
內政部國土測繪中心 2026 代碼服務－鄉鎮市區清單(戶政)
行政院公共工程委員會 2026 行政院公共工程委員會全球資訊網
各檢察署、監獄與看守所 2026 各機關全球資訊網（逐一列於 DATA_SOURCES.md）

此開放資料依政府資料開放授權條款 (Open Government Data License) 進行公眾釋出，使用者於遵守本條款各項規定之前提下，得利用之。
政府資料開放授權條款：https://data.gov.tw/license
```

## Reporting a mistake

Open a [GitHub issue](https://github.com/imgarylai/taiwan-legal-institutions/issues) with:

1. which entry (official name) and which field is wrong
2. what it should be
3. a link to an official page that shows it

To send the fix yourself, see [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

[MIT](LICENSE)
