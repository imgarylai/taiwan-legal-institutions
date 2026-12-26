# Taiwan Legal Institutions

臺灣的法院（含簡易庭）、檢察署、仲裁機構、鄉鎮市調解委員會、監獄與看守所：正式名稱、簡稱、地址、電話、審級與通常的上訴法院，並可用全名或簡稱查詢。只有資料與函式，不依賴任何框架，伺服器與瀏覽器都能使用。

[![CI](https://github.com/imgarylai/taiwan-legal-institutions/actions/workflows/test.yml/badge.svg)](https://github.com/imgarylai/taiwan-legal-institutions/actions/workflows/test.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**資料有錯，或想幫忙核對？→ [一起來維護](#一起來維護)**

## 每一筆資料都查得到來歷

- **有出處、有日期：** 每一筆都附查證的官方網頁（`source`）與查證日期（`checkedOn`）。
- **有紀錄：** 每一次修改都是一個 git commit，訊息裡附上依據的官方網頁。何時改、改了什麼、依據哪一頁，都留得下來。
- **能回頭查：** 機關搬遷、改名或換電話之後，仍查得到本專案先前記載的內容。

```bash
git blame src/data/courts.ts             # 每一行最後一次修改的 commit
git log -p -- src/data/courts.ts         # 法院資料的完整修改紀錄
git log -p -S "博愛路131號" -- src/data  # 追某個地址何時出現、何時消失
```

紀錄從 2026 年 12 月本專案建立時開始，更早的變動不在其中。

## 使用前請注意

- **本套件不是官方名冊。** 重要的書狀、送達或期限，請向各機關查證。
- **調解委員會不是抄自名冊**，而是依《鄉鎮市調解條例》（每一鄉、鎮、市、區設一調解委員會）與鄉鎮市區清單推導而得，因此**沒有地址與電話**。
- **地址與電話有許多讀自網際網路檔案館（Internet Archive）的存檔**，因為官方網站當時無法直接連線；可能已經過時。監獄與看守所的地址與電話全部如此。
- **`appealsTo` 只是通常的上訴法院，不是法律意見。** 只在由法院及其轄區即可確定唯一答案時才填寫；沒有填寫不代表不能上訴。實際的救濟法院依案件類型與裁判內容而定。

## 安裝

套件尚未發佈到 npm。

```bash
npm install taiwan-legal-institutions
```

## 使用方式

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

// 簡稱對到多個機關時，findInstitutions 全部列出，findInstitution 不猜
findInstitutions("中山區調解會").map((item) => item.name);
// ["臺北市中山區調解委員會", "基隆市中山區調解委員會"]
findInstitution("中山區調解會"); // undefined

foldTai("台中"); // "臺中"
institutionKey("台 北　地院"); // "臺北地院"

institutions.filter((item) => item.kind === "court"); // 78 個法院與簡易庭
correctionalFacilities.length; // 41
```

比對時，台與臺視為相同、套用 Unicode NFKC 正規化、忽略空白與英文大小寫。只比對完整的正式名稱或簡稱，不做部分比對。

### API

| 名稱                     | 說明                                             |
| ------------------------ | ------------------------------------------------ |
| `institutions`           | 法院、檢察署、仲裁機構、調解委員會，共 480 筆    |
| `correctionalFacilities` | 監獄與看守所，共 41 筆                           |
| `findInstitutions(text)` | 全名或簡稱所指的所有機關                         |
| `findInstitution(text)`  | 唯一所指的機關；查無或指向多個時回傳 `undefined` |
| `institutionKey(text)`   | 比對用的正規化字串，不可用於顯示                 |
| `foldTai(text)`          | 將「台」寫成「臺」                               |
| `Institution`            | 型別                                             |
| `CorrectionalFacility`   | 型別                                             |

```typescript
type Institution = {
  name: string; // 正式名稱
  aliases: readonly string[]; // 常用簡稱
  kind: "court" | "prosecutors" | "arbitration" | "mediation";
  level?: 1 | 2 | 3; // 一審、二審、三審；僅法院與檢察署
  address?: string; // 調解委員會沒有
  phone?: string; // 總機，(區碼)號碼；調解委員會沒有
  source: string; // 查證的網頁
  checkedOn: string; // 查證日期 YYYY-MM-DD
  appealsTo?: string; // 通常的上訴法院
};

type CorrectionalFacility = {
  name: string;
  address: string;
  phone: string;
  source: string;
  checkedOn: string;
};
```

監獄與看守所是收容人的處所，不是受理或處理案件的機關，因此獨立成一個清單，查詢受理機關時不會出現。只匯入其中一個清單時，打包工具可以把另一個清單移除（tree-shaking）。

## 資料來源

| 資料         | 來源                                                                                                                                               | 查證日期   |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| 法院與簡易庭 | [司法院法院資訊頁](https://www.judicial.gov.tw/tw/np-1889-1.html)（115-08-25 更新）                                                                | 2026-12-26 |
| 憲法法庭     | [憲法法庭網站](https://cons.judicial.gov.tw/)                                                                                                      | 2026-12-26 |
| 檢察署       | 名稱：法務部；地址與電話：各檢察署官網（`www.<機關>.moj.gov.tw`）                                                                                  | 2026-12-26 |
| 仲裁機構     | 行政院公共工程委員會所列四個仲裁機構；地址與電話：各機構官網                                                                                       | 2026-12-26 |
| 調解委員會   | [鄉鎮市調解條例](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0020003)＋[內政部國土測繪中心鄉鎮市區清單](https://data.gov.tw/dataset/102011) | 2026-12-25 |
| 監獄與看守所 | 清單：[法務部矯正署機關清單](https://data.gov.tw/dataset/62719)；地址與電話：各機關官網的網際網路檔案館存檔                                        | 2026-12-26 |

每一筆資料都有自己的 `source` 與 `checkedOn`（調解委員會的查證日期是鄉鎮市區清單的日期）。

各來源的使用條款見 [DATA_SOURCES.md](DATA_SOURCES.md)。政府網站與開放資料多採政府資料開放授權條款，**利用時必須標示出處**；四個仲裁協會未找到授權條款。MIT 授權適用於本專案的程式碼；資料的權利仍依各來源的規定。

### 出處標示

再散布本套件的資料，或以資料製作衍生物時，請保留下列聲明：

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

## 一起來維護

機關會搬家、改名、換電話，這份資料需要大家幫忙核對。**不寫程式也可以幫忙。**

| 你可以做的事                                 | 怎麼做                                                                                                                |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| 回報錯誤                                     | 開 [issue](https://github.com/imgarylai/taiwan-legal-institutions/issues)：哪一筆、哪個欄位、正確內容、官方網頁連結   |
| 到官網核對地址與電話（**人在台灣特別需要**） | [issue #1](https://github.com/imgarylai/taiwan-legal-institutions/issues/1)：很多官網從境外連不上。只核對幾筆也很歡迎 |
| 直接修正資料                                 | 改 `src/data/` 後送 PR，步驟見 [CONTRIBUTING.md](CONTRIBUTING.md)                                                     |
| 做自動更新檢查等工具                         | 見 [TODO.md](TODO.md)                                                                                                 |

## 授權

[MIT](LICENSE)
