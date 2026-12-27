# taiwan-legal-institutions

臺灣的法院、檢察署、仲裁機構、調解委員會、監獄與看守所的資料與查詢函式。沒有執行期相依套件、不依賴框架，伺服器與瀏覽器都能用。使用者是臺灣人：文件、註解、測試名稱與 commit 訊息用繁體中文，程式識別字用英文。待辦在 `TODO.md`，各來源的使用條款在 `DATA_SOURCES.md`。

## 指令

pnpm，Node 22 以上。

```bash
pnpm install
pnpm run lint
pnpm run type-check
pnpm test
pnpm run build   # tsup，接著 scripts/check-tree-shaking.mjs
pnpm run check-updates   # 建置後比對資料與官方頁面，只回報、不改資料
```

## 結構

- `src/data/`：資料，一筆一段可直接閱讀的內容。`mediation.ts` 由 `townships.ts` 推導調解委員會。
- `src/institutions.ts`：`institutions`，把各資料檔接起來。
- `src/lookup.ts`：`foldTai`、`institutionKey`、`findInstitutions`、`findInstitution`。
- `src/types.ts`、`src/index.ts`：型別與公開 API。
- `scripts/compare.mjs`：比對資料與官方頁面的純函式；`scripts/check-updates.mjs` 負責下載與輸出，`check-updates.yml` 每月執行並把差異寫進一個 issue。

## 規則

- 名稱、簡稱、地址、電話、來源、日期，只有讀過官方頁面才能改（見 `CONTRIBUTING.md`），絕不憑記憶填寫。
- git 紀錄就是資料的履歷：commit 訊息附官方頁面與讀取日期，不改寫 `main`。
- 資料一律寫「臺」，不寫「台」。
- 監獄與看守所是和 `institutions` 分開的清單：它們是收容人的處所，不受理或處理案件。
- 只匯入一個清單的人不能帶到其他清單：保留 `sideEffects: false`；模組載入時不做事，除非標了 `/* @__PURE__ */`；不壓縮。
- 函式庫程式不使用 Node 或 DOM API（`tsconfig.json` 沒有 `types`）。
- 合併到 `main` 後由 semantic-release 自動發佈。不手動改 `version` 或 `CHANGELOG.md`，repo 裡不放 npm token。
- commit 採用 Conventional Commits：類型用英文，說明用繁體中文。
