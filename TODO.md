# 待辦事項

## b. 到官方網站現場重讀地址與電話

2026-12-26 的地址與電話和 `DATA_SOURCES.md` 所列頁面比對相符，但多數讀的是 Internet Archive 存檔，因為那些網站從境外連不上（[issue #1](https://github.com/imgarylai/taiwan-legal-institutions/issues/1)）。先看最舊的：中華不動產仲裁協會（2024-04-15 的存檔）與明德外役監獄（2025 年）。

**完成條件：** 每一筆有地址的資料，讀過官網現場頁面後更新 `checkedOn`，連不上的在 PR 列出並寫明試了什麼；已讀過現場頁面的資料移除舊存檔的註解；README 關於 Internet Archive 的說明仍然符合實情；`pnpm test` 通過。

## d. 第二版（現在不做）：字別與案號

常見字別與案號解析，只依官方文件。

**完成條件：** 每個字別都附出自的官方文件，有 `source` 與 `checkedOn`；解析有接受與拒絕的測試；只匯入機關清單的人不會帶到字別（`scripts/check-tree-shaking.mjs`）。
