# 待辦事項

## b. 到官方網站現場重讀地址與電話

2026-12-26 的地址與電話和 `DATA_SOURCES.md` 所列頁面比對相符，但多數讀的是 Internet Archive 存檔，因為那些網站從境外連不上（[issue #1](https://github.com/imgarylai/taiwan-legal-institutions/issues/1)）。先看最舊的：中華不動產仲裁協會（2024-04-15 的存檔）與明德外役監獄（2025 年）。

**完成條件：** 每一筆有地址的資料，讀過官網現場頁面後更新 `checkedOn`，連不上的在 PR 列出並寫明試了什麼；已讀過現場頁面的資料移除舊存檔的註解；README 關於 Internet Archive 的說明仍然符合實情；`pnpm test` 通過。

## c. 更新檢查

寫一支比對資料與官方頁面的腳本，再用排程 workflow 把差異開成 issue。它不修改資料，也不開修改資料的 PR。只有這個 workflow 有 `issues: write`，測試 workflow 維持 `contents: read`。連不上的頁面要回報「未檢查」，不是「沒有變動」。鄉鎮市區清單要帶縣市代碼（`ListTown1/A`），不帶會回傳空清單。

**完成條件：** 腳本有用儲存的頁面樣本做的測試，涵蓋地址變更、新增、缺少、連不上四種情況；手動執行 workflow 時，故意放入的差異會開出一個 issue，再跑一次不會重複開；執行後 `git status` 是乾淨的。

## d. 第二版（現在不做）：字別與案號

常見字別與案號解析，只依官方文件。

**完成條件：** 每個字別都附出自的官方文件，有 `source` 與 `checkedOn`；解析有接受與拒絕的測試；只匯入機關清單的人不會帶到字別（`scripts/check-tree-shaking.mjs`）。
