# Mandarin Resistance · The Fall of the Golden Empire

《華語抵抗軍：黃金帝國的覆滅》可玩開發版 0.5，2026-12-16

## 版本更新

本次接續更新 44 篇閱讀與 220 題，舊存檔可匯入。教師報告新增金老闆高頻錯詞與分篇閱讀覆蓋。長篇閱讀請在文章內向下捲動。

第二冊 15 課和第三冊 12 課共 1,506 筆詞條、176 組句型及 880 道組句題。主線第 16 單元對應第三冊第一課。從 Menu → Field manual 進入手冊。

升級時請先在舊版 Records → Export Save 下載存檔，再於新版 Records → Import Save 匯入。本機檔案換目錄可能使用不同的瀏覽器儲存空間。

## 開始遊戲

在電腦上解壓縮整份檔案，保留原本的資料夾結構，用 Chrome 開啟 index.html。遊戲不需要安裝程式。第一次按鈕操作後才會有音樂。手機建議使用部署後的 HTTPS 網址。

- Begin resistance 開始冒險，World map 選擇區域。打贏四場連戰後開下一關，每五個主線單元有一個區域 Boss。
- Settings 可切換繁體、拼音、慢速、音量、減少動態效果及下一次挑戰的彈幕模式。點單字塊或拖到答案區，點選已加入的字塊可移除。彈幕用方向鍵、WASD 或在框中拖曳。
- 金老闆在第 4 個主線單元起可能出現。完成第 3 關不代表下一關一定會遇到。每次挑戰一個主線關卡至多一次，重玩可再次遭遇。沒有真錢、付費或現金獎勵。
- 同關不補滿血。錯題會再抽回戰鬥中。結算依剩餘 HP 評級。死亡重打當前關卡，不清除歷史最高成績。
- Save & leave 回到地圖。Resume 續玩。Records → Export Save 可備份成 JSON。Import Save 可換裝置。進度依瀏覽器和網站來源分開，本機開檔和 GitHub Pages 的存檔也各自獨立。瀏覽器隱私模式或清理網站資料可能使存檔消失。部署或更新前請先匯出。
- Mistake Bank 練習不扣主線血量，連續答對三次會從待複習清單移除。Teacher Report 可匯出 JSON、CSV 與可閱讀的 HTML。報告僅保留在使用者的瀏覽器或匯出檔，沒有自動送出。
- 報告中的 After 24h+ 只計距上一次商人測到同字至少 24 小時的後續回答。沒有紀錄顯示「—」。歷史單元表僅計正式商人戰，Unit performance 也計錯題練習。

## GitHub Pages 部署

1. 建立或選用 GitHub 儲存庫，將解壓縮後的 index.html、css、js、data、voice 一起放在發佈目錄。請保留大小寫和相對路徑，不能只傳 HTML 或把 ZIP 直接當作網站。
2. 若使用 main 分支根目錄，在儲存庫 Settings → Pages 選 Deploy from a branch，選 main 及 /(root) 後儲存。若用 docs 資料夾則選 /docs，並把上述內容全部放進該資料夾。
3. 部署完成後，用 Pages 提供的網址開啟。首題答題後測試朗讀。若要分批上傳，可先傳 index.html、css、js、data，再上傳 voice 內所有 300 個檔案到同名資料夾，兩批完成後再交給學生。
4. 不需要 API 金鑰。請勿把個人存檔或學生報告加入公開儲存庫。部署前請確認教材及語音的使用授權。

## 開發接續

- data/course.json 為可編輯資料庫。data/course.js 是相同資料加上 const DB= 的本機載入版。修改後需同步，不能只修改其中一份。lex 使用繁體作鍵，每筆為簡體、拼音、聲音編號。題庫不包含整本課本。
- js/game.js 負責關卡、血量、評分和存檔，js/questions.js 負責抽題、語序及拖曳，js/jin.js 的 JIN 常數統一設定機率、保底、回血和傷害。js/tools.js 為報告與設定。js/art.js、js/scenes.js 和 js/audio.js 負責畫面和聲音。
- voice 分批載入預生成的 16 kHz 中文語音。編號除以 24 向下取整決定檔案。未附的語句若朗讀失敗，會嘗試系統語音。正式檔案須保留整個 voice 資料夾。
- 本版不是教材全收錄版。測試、規格保留及待開發項目請看 PROGRESS.md。
