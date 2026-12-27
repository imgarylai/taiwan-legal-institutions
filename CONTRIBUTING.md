# 參與貢獻

謝謝你願意幫忙。機關會搬家、改名、換電話，這份資料需要有人持續核對。

不寫程式也可以幫忙：開一個 [issue](https://github.com/imgarylai/taiwan-legal-institutions/issues)，寫明哪一筆、哪個欄位、正確的內容，並附官方網頁連結。

## 開始

需要 Node 22 以上與 pnpm。

```bash
pnpm install
pnpm run lint
pnpm run type-check
pnpm test
pnpm run build
```

## 資料在哪裡

都在 `src/data/`，一筆資料就是一段可以直接閱讀、手動修改的內容。

| 檔案                        | 內容                                 |
| --------------------------- | ------------------------------------ |
| `courts.ts`                 | 法院與簡易庭                         |
| `prosecutors.ts`            | 檢察署                               |
| `arbitration.ts`            | 仲裁協會                             |
| `correctionalFacilities.ts` | 監獄與看守所                         |
| `townships.ts`              | 鄉鎮市區清單，調解委員會由這裡推導   |
| `mediation.ts`              | 推導調解委員會的規則，一般不需要修改 |

## 資料原則

- **只依官方網頁。** 用機關自己的網站或政府開放資料，不用第三方整理的清單，也不憑記憶或推測填寫。
- **用「臺」，不用「台」。** 名稱與地址照官方頁面的寫法，只把台改成臺。
- **`phone` 只放總機或主要聯絡電話**，不放傳真和分機。寫成 `(區碼)號碼`，號碼中的連字號照官方頁面。

## 找出過時的資料

```bash
pnpm run check-updates
```

它會下載官方頁面並列出對不上的資料，不會修改任何檔案。GitHub Actions 每月也會執行一次，把差異寫進 `data-check` 標籤的 issue。

很多官網從臺灣以外連不上，會列為「未檢查」，那**不代表沒有變動**。**在臺灣執行最有用**，請把結果貼到 [issue #1](https://github.com/imgarylai/taiwan-legal-institutions/issues/1)。程式比對不能取代閱讀：更新 `checkedOn` 之前，仍要自己讀過頁面。

## 修正一筆資料

1. 在 `src/data/` 找到那一筆。
2. 對照官方頁面修改。
3. 有換來源網頁就更新 `source`。用到新的網站時，在 [DATA_SOURCES.md](DATA_SOURCES.md) 補上它的使用條款。
4. 只把**這一筆**的 `checkedOn` 改成你讀官方頁面的日期（`YYYY-MM-DD`）。
5. 如果讀的是 Internet Archive 存檔，在該筆上方用註解寫明存檔日期；之後讀過現場頁面，就把註解移除。

調解委員會不是逐筆手寫的：修改 `townships.ts` 中該縣市那一列，並更新該列的日期，它就是該縣市各調解委員會的 `checkedOn`。

法院改名時，其他筆的 `appealsTo` 如果指向它，也要一起改，測試會提醒你。

機關真的新設或裁撤時，除了改資料，還要更新 `src/institutions.test.ts` 與兩份 README 裡的筆數，並附上官方公告。

## Commit 與 Pull Request

git 紀錄就是這份資料的履歷，所以：

- **一筆資料一個 commit。**
- **官方網頁連結與讀取日期寫在 commit 訊息裡。** 只寫在 PR 說明的內容，不會留在 git 紀錄中。
- 訊息採用 [Conventional Commits](https://www.conventionalcommits.org/)：類型用英文（`fix`、`feat`、`docs`），說明用繁體中文並寫出機關正式名稱：

  ```text
  fix(courts): 更正臺灣臺北地方法院的地址

  2026-12-26 讀取：https://www.judicial.gov.tw/tw/np-1889-1.html
  ```

- PR 以 **rebase** 合併，不要 squash，否則逐筆紀錄會被壓成一筆。
- 不改寫 `main` 上已有的紀錄。
- 合併到 `main` 後會自動發佈到 npm：`fix` 發修訂版，`feat` 發次版本，`docs`、`chore` 不發佈。所以資料更正請用 `fix`。不要手動改 `version` 或 `CHANGELOG.md`。

## 想做更大的事

待辦事項在 [TODO.md](TODO.md)，每一項都寫了完成條件。動手前先開 issue 說一聲，避免重工。
