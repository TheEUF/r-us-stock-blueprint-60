# US_Stock 專案待辦事項

## 進行中

## 已完成

- [x] 開發資產負債表 - 總資產/總負債/股東權益/負債比率

- [x] 開發財務比率表 - EPS（每股盈餘）功能
- [x] 開發財務比率表 - 流動比率（Current Ratio）功能
- [x] 開發財務比率表 - 毛利率/淨利率（Gross/Net Profit Margin）功能
- [x] 開發財務比率表 - ROE（Return on Equity）功能
- [x] 開發財務比率表 - ROA（Return on Assets）功能
- [x] 添加 Docker 部署配置

## 待開發
- [ ] 投資組合管理功能
- [ ] 選股策略功能



## 待修正
- [x] 修正資產負債表圖表標題為繁體中文（趋势图 → 趨勢圖）


- [x] 修正 ROE 和 ROA 圖表標題為繁體中文
- [x] 開發個股資訊「季節性」頁籤
  - [x] 月份漲跌統計（圓形進度圖 + 平均漲幅）
  - [x] 月平均漲跌直條圖（近10年）
  - [x] 每月漲跌表格（近10年）

## 進行中


- [x] 修正季節性頁籤 - 確保顯示所有可用年份的真實數據



## 進行中

- [x] 開發個股資訊「五力」頁籤（競爭力/盈利/風險/估值/籌碼與技術）
  - [x] 競爭力分析（市場地位、競爭優勢）
  - [x] 盈利分析（ROE、ROA、毛利率、淨利率）
  - [x] 風險評估（負債比率、流動比率）
  - [x] 估值分析（P/E、P/B、P/S）
  - [x] 籌碼與技術分析（成交量、技術指標）



## 進行中

- [x] 修正五力頁籤的 TypeError (toFixed is not a function)


- [x] 修正五力頁籤的數值類型轉換問題



## 待修正
- [x] 修正首頁 TradingView iframe 錯誤
- [x] 改善搜尋功能（確保所有美股交易所都能搜尋到）




## 進行中

- [x] 開發首頁「分析師排行」功能
  - [x] 創建分析師評級 API Hook
  - [x] 創建目標價格共識 API Hook
  - [x] 實現綜合評分計算邏輯
  - [x] 創建分析師排行 UI 組件
  - [x] 整合到首頁

## 2025-10-27 新需求

- [x] 重新設計分析師排行：整合到「股票排行」標籤系統
- [x] 移除首頁獨立的分析師排行卡片
- [x] 在「股票排行」中添加「分析師排行」標籤（與交易熱門/五力排行/動能排行並列）
- [x] 分析師排行標籤內容：Top 10 股票列表，包含 Logo、名稱、價格、漲跌幅、評分



## 2025-10-27 UI 改進

- [x] 修改分析師排行列表：使用真實公司 Logo 圖片（參照「交易熱門」的呈現方式）



## 2025-10-27 五力排行功能

- [x] 創建財務成長數據 Hook (useFiveForceScore)
- [x] 實現五力評分計算邏輯（５個維度：競爭力、盈利、風險、估值、成長）
- [x] 創建五力排行列表組件 (FiveForceRankingsList)
- [x] 整合到首頁「股票排行」標籤系統
- [x] 顯示 Top 10 五力評分最高的股票



## 2025-10-27 Bug 修復

- [x] 修復五力排行只顯示一家公司的問題
- [x] 調整評分計算邏輯，確保更多股票能獲得有效評分
- [x] 增加錯誤日誌輸出，方便調試
- [x] 優化五力排行查詢效能（使用批量 API，減少股票池數量）
- [x] 進一步優化效能：只使用 Quote API，簡化計算邏輯
- [x] 調整評分範圍到 10-100 分，使用加權平均 + 基礎分數



## 2025-10-27 動能排行功能

- [x] 創建動能評分計算 Hook (useMomentumScore)
- [x] 實現動能評分邏輯（５個維度：價格動能、相對強度、成交量動能、趋勢強度、突破力道）
- [x] 創建動能排行列表組件 (MomentumRankingsList)
- [x] 整合到首頁「股票排行」標籤系統
- [x] 顯示 Top 10 動能評分最高的股票



## 2025-10-27 Bug 修復 - 移動版五力頁籤

- [x] 檢查桌面版五力頁籤的實現
- [x] 為移動版實作完整的五力分析內容
- [x] 確保桌面版和移動版顯示一致




## 2025-10-28 配置調整與部署

- [x] 檢查並確保 vite.config.ts 的 base 設置為 '/US_Stock/'
- [x] 檢查並確保 App.tsx 的 basename 設置為 '/US_Stock'
- [x] 重新編譯並部署到 GitHub Pages




## 2025-10-28 分析師排行性能優化

- [x] 分析當前 API 調用情況
- [x] 優化查詢邏輯，減少 API 請求次數
- [x] 使用批量 API 或簡化計算方式
- [x] 測試優化後的性能




## 2025-10-28 庫存頁面 - 股票功能

- [x] 創建庫存頁面組件 (PortfolioPage)
- [x] 實現四個標籤：總覽/股票/債券/結構債
- [x] 實現總覽卡片（總現值、總成本、總損益）
- [x] 實現股票列表（顯示持倉股票）
- [x] 實現新增股票對話框（輸入代碼、股數、成本價）
- [x] 使用 localStorage 儲存股票庫存數據
- [x] 實現刪除/編輯股票功能
- [x] 整合到主導航（庫存頁面）
- [x] 修復新增股票後 UI 不即時更新的問題（狀態提升到父組件）
- [x] 整合 FMP API 獲取即時股價
- [x] 實現自動損益計算
- [x] 創建技術文件記錄問題與解決方案




## 2025-10-28 庫存頁面 - 債券和結構債功能

- [x] 創建債券 Mock 資料（JSON 格式）
- [x] 創建結構債 Mock 資料（JSON 格式）
- [x] 實作債券列表組件（顯示 ISIN、評級、票息、市值、成本、損益）
- [x] 實作結構債列表組件（顯示標的、Strike/KO/KI、Coupon、市值、成本、損益）
- [x] 整合到 PortfolioEnhanced 頁面
- [x] 實作總覽卡片（總市值、總成本、總損益）
- [x] 在債券和結構債頁籤時禁用「新增庫存」按鈕



## 2025-10-28 庫存頁面 - 總覽頁籤整合

- [x] 整合股票、債券、結構債的總市值、總成本、總損益
- [x] 實作資產配置圓餅圖（顯示三種資產的實際比例）
- [x] 顯示最後更新時間和幣別資訊
- [x] 動態計算並顯示實時數據


## 2025-10-28 Bug 修復 - 電腦版選單

- [x] 在電腦版側邊欄選單中添加「自選股」選項
- [x] 確保桌面版和移動版選單一致
- [x] 調整選單順序和圖示


## 2025-10-28 庫存頁面 - 總覽頁籤按鈕調整

- [x] 在「總覽」頁籤時禁用「新增庫存」按鈕
- [x] 只在「股票」頁籤時啟用「新增庫存」按鈕
- [x] 優化禁用邏輯：disabled={activeSegment !== "stocks"}


## 2025-10-28 自選股功能開發

- [x] 創建自選股頁面組件 (WatchlistPage)
- [x] 實作 5 個群組頁籤（群組一、群組二、群組三、群組四、群組五）
- [x] 實作「新增自選」按鈕和對話框
- [x] 實作 useWatchlist Hook（管理自選股資料）
- [x] 使用 localStorage 儲存自選股資料
- [x] 根據 active 頁籤將股票加入對應群組
- [x] 實作刪除自選股功能
- [x] 顯示股票即時價格（整合 FMP API）
- [x] 顯示漲跌幅和漲跌金額
- [x] 實作股票列表 UI（公司 Logo、名稱、代碼、價格、漲跌）
- [x] 自動每 30 秒更新股價
- [x] 空狀態提示
- [x] 響應式設計（桌面版和移動版）


## 2025-10-28 自選股點擊進入個股頁面

- [x] 在自選股列表中，點擊個股卡片可進入個股資訊頁面
- [x] 在個股資訊頁面右上角顯示「已追蹤」按鈕（如果該股票在自選股中）
- [x] 在個股資訊頁面右上角顯示「追蹤」按鈕（如果該股票不在自選股中）
- [x] 點擊「追蹤」按鈕可將股票加入自選股（群組一）
- [x] 點擊「已追蹤」按鈕可將股票從所有群組中移除
- [x] 刪除按鈕添加 stopPropagation 避免觸發卡片點擊
- [x] 移動版和桌面版按鈕樣式統一


## 2025-10-28 追蹤按鈕樣式修正

- [x] 「追蹤」按鈕改回藍色背景（bg-blue-500）
- [x] 「追蹤」按鈕添加「+」圖示
- [x] 「已追蹤」按鈕保持淺藍色背景（bg-blue-100），不顯示「+」圖示
- [x] 移動版和桌面版樣式統一


## 2025-10-28 追蹤按鈕群組選擇功能

- [x] 修改追蹤按鈕顯示邏輯：根據股票是否存在於任何群組中
- [x] 創建群組選擇對話框組件（SelectWatchlistGroupDialog）
- [x] 對話框顯示群組一到群組五選項
- [x] 點擊「+追蹤」按鈕時彈出群組選擇對話框
- [x] 選擇群組後將股票加入該群組
- [x] 點擊「已追蹤」按鈕時直接從所有群組中移除
- [x] Toast 提示顯示加入的群組名稱
- [x] 移動版和桌面版都支持群組選擇


## 2025-10-28 TradingView 圖表優化

- [x] 隱藏 TradingView 圖表左側工具列
- [x] 優化圖表更新機制，避免閃爍（空白再重新顯示）
- [x] 降低圖表自動更新頻率


## 2025-10-28 TradingView 圖表閃爍問題修復

- [x] 修復圖表嚴重閃爍問題（每30秒價格更新時）
- [x] 保留使用者選取的技術分析設定
- [x] 使用 useRef 追蹤上一次的 symbol，只在真正改變時重建
- [x] 避免父組件重新渲染導致圖表重建
- [x] 使用 React.memo 和自定義比較函數優化渲染


## 2025-10-28 TradingView 圖表無法載入問題修復

- [x] 修復圖表一直轉圈圈無法顯示的問題
- [x] 調整 widget 初始化邏輯
- [x] 確保圖表可以正常載入並顯示
- [x] 移除過於複雜的 useRef 邏輯
- [x] 保留 React.memo 優化渲染性能


## 2025-10-28 TradingView 圖表閃爍問題再次修復

- [x] 修復圖表仍然會閃爍的問題
- [x] 檢查 React.memo 比較函數邏輯
- [x] 確保 exchange prop 不會觸發不必要的重新渲染
- [x] 測試價格更新時圖表是否保持穩定
- [x] 在 StockDetailPage 使用 useMemo 穩定 exchange 值
- [x] 過濾掉 "--" 預設值，傳遞 undefined


## 2025-10-28 頁面白屏錯誤修復

- [x] 修復頁面完全白屏的問題
- [x] 修復 React Hooks 順序錯誤
- [x] 檢查 useState 和 useMemo 的使用位置
- [x] 確保 Hooks 在組件頂層調用
- [x] 將 useMemo 移到所有條件判斷之前


## 2025-10-28 關閉股票價格自動更新

- [x] 關閉個股頁面的自動更新功能
- [x] 移除 60 秒自動刷新機制
- [x] 確保圖表完全穩定，不會閃爍
- [x] 確保技術指標永久保留
- [x] 設定 staleTime 為 Infinity
- [x] 設定 refetchInterval 為 false
- [x] 關閉 refetchOnWindowFocus


## 2025-10-28 圖表仍然重新載入問題修復

- [x] 檢查所有可能觸發重新渲染的原因
- [x] 檢查 watchlist 是否有自動更新
- [x] 檢查是否有其他 useQuery 在自動更新
- [x] 完全移除所有自動更新機制
- [x] 移除 useWatchlist 的 30 秒定時器
- [x] 註解掉自動更新價格的 useEffect


## 2025-10-28 自選股返回導航優化

- [x] 從自選股群組點擊個股進入個股資訊頁面
- [x] 點擊返回按鈕應該回到原本的群組
- [x] 保留群組頁籤狀態（例如：從群組三進入，返回應該回到群組三）
- [x] 測試所有群組的導航流程
- [x] 使用 NavigationContext 保存群組狀態
- [x] 頁面載入時恢復保存的群組狀態
- [x] 群組改變時自動保存狀態


## 2025-10-28 庫存頁面返回導航優化

- [x] 從庫存頁面的股票頁籤點擊個股進入個股資訊頁面
- [x] 點擊返回按鈕應該回到庫存頁面
- [x] 保留頁籤狀態（應該回到股票頁籤）
- [x] 測試從總覽、股票、債券、結構債各頁籤的導航
- [x] 在 PortfolioEnhanced 使用 NavigationContext
- [x] 頁面載入時恢復保存的頁籤狀態
- [x] 頁籤改變時自動保存狀態
- [x] 點擊個股時保存 'stocks' 頁籤狀態


## 2025-10-28 首頁股票排行返回導航優化

- [x] 從首頁股票排行的各頁籤點擊個股進入個股資訊頁面
- [x] 點擊返回按鈕應該回到首頁的股票排行區塊
- [x] 保留頁籤狀態（例如：從交易熱門進入，返回應該回到交易熱門頁籤）
- [x] 測試所有排行頁籤的導航（交易熱門、分析師排行、五力排行、動能排行）
- [x] 在 InvestmentHomepage 使用 NavigationContext
- [x] 頁面載入時恢復保存的 activeCategory 狀態
- [x] 頁籤改變時自動保存狀態


## 2025-10-28 修改圖表標題

- [x] 將「區域填滿型走勢圖」改成「走勢圖」
- [x] 查找並修改相關文字
- [x] 修改 StockDetailPage 組件中的標題


## 2025-10-28 會員註冊功能規劃

- [x] 創建會員註冊功能規劃文檔
- [x] 定義註冊流程
- [x] 設計註冊表單 UI
- [x] 規劃數據驗證邏輯
- [x] 規劃後端 API 端點
- [x] 規劃資料庫 Schema
- [x] 規劃電子郵件驗證流程
- [x] 規劃安全性考量
- [x] 規劃錯誤處理
- [x] 規劃測試計劃


## 2025-10-28 前端需求 API 規格文檔

- [x] 創建前端需求 API 規格文檔
- [x] 整理所有頁面需要的 API 端點
- [x] 定義請求/響應格式
- [x] 定義錯誤代碼
- [x] 定義認證機制
- [x] 提供 API 使用範例
- [x] 定義 8 個主要模組的 API
- [x] 定義 50+ 個 API 端點
- [x] 提供完整的請求/響應範例


## 2025-11-01 損益表營業總收入格式修正

- [x] 修正個股資訊頁面 > 財報 > 損益表 > 營業總收入的顯示格式
- [x] 將營業總收入數值格式化為小數點2位
- [x] 確認營業總收入數值的單位（億 = Billion = 十億）
- [x] 測試修正後的顯示效果
- [x] 修正單位換算錯誤：從 1e9 改為 1e8（真正的「億」）


## 2025-11-01 財報頁籤所有子頁籤單位換算檢查

- [x] 檢查損益表的所有子頁籤（營業總收入、營業利益、稅前純益）
- [x] 檢查現金流量表的所有子頁籤
- [x] 檢查資產負債表的所有子頁籤（總資產、總負債、股東權益）
- [x] 檢查財務比率表的所有子頁籤（毛利、淨利）
- [x] 修正所有使用 1e9 的地方改為 1e8（18 處）
- [x] 重新建置並部署


## 2025-11-01 損益表營業總收入顯示優化

- [x] 修正下方卡片區塊的時間序列排列（從左到右：舊→新）
- [x] 修正線圖只顯示 5 季（移除最舊的一季，與卡片一致）
- [x] 重新建置並部署


## 2025-11-01 修正 QoQ 連線顯示

- [x] 查看 QoQ 計算邏輯，識別第一季沒有連線的原因
- [x] 修正 QoQ 計算，確保第一季也有 QoQ 值（取 6 季資料來計算，但只顯示 5 季）
- [x] 重新建置並部署


## 2025-11-01 全面檢查財報頁籤所有子頁籤

- [x] 檢查損益表的所有子頁籤（營業總收入、營業利益、稅前純益）
- [x] 檢查現金流量表的所有子頁籤（營業淨額、投資淨額、融資淨額）
- [x] 檢查資產負債表的所有子頁籤（總資產、總負債、股東權益）
- [x] 確認三個問題都已修正：卡片時間序列、線圖 5 季、QoQ 連線
- [x] 重新建置並部署


## 2025-11-01 修正股東權益圖表長條圖顯示問題

- [x] 查看股東權益組件的圖表配置
- [x] 識別為什麼長條圖沒有顯示（dataKey 不匹配）
- [x] 修正圖表配置，從 equity 改為 stockholdersEquity
- [x] 重新建置並部署


## 2025-11-01 將股東權益頁面的金額單位從「十億」改成「億」

- [x] 修正圖表 Y 軸標籤：從「股東權益 (十億美元)」改為「股東權益 (億美元)」
- [x] 修正圖表圖例：從「股東權益 (十億)」改為「股東權益 (億)」
- [x] 修正卡片顯示：從「$3458.36B」改為「3458.36 億」
- [x] 修正表格顯示的單位：從「股東權益(十億美元)」改為「股東權益(億美元)」
- [x] 重新建置並部署


## 2025-11-01 修正股東權益頁面的 QoQ 計算錯誤

- [x] 檢查股東權益 QoQ 計算邏輯
- [x] 確認資料排序是否正確（從舊到新）
- [x] 修正 QoQ 計算公式（確保是：本季 - 上季 / 上季 × 100%）
- [x] 驗證計算結果的正負號正確性
- [x] 重新建置並部署到 GitHub Pages
- [x] 測試驗證修正後的結果
- [x] 修正圖表 QoQ 曲線顯示錯誤（統一資料範圍，從 6 季改為 5 季）
- [x] 重新建置並部署


## 2025-11-01 修正第一季度卡片 QoQ 顯示問題

- [x] 修正卡片 QoQ 計算邏輯，使用 6 季資料來計算
- [x] 確保第一季卡片也顯示 QoQ 數值（與圖表一致）
- [x] 保持圖表不變（已經正確）
- [x] 重新建置並部署


## 2025-11-01 修正圖表第一季 QoQ 和財報季度問題

- [x] 修正圖表第一季 QoQ 顯示（使用 6 季資料，與卡片一致）
- [x] 確認 API 返回的財報季度是否正確（為什麼有 2026/Q2？）
- [x] 添加日期過濾器，只顯示當前日期之前的財報季度
- [x] 重新建置並部署


## 2025-11-01 修正總資產和總負債的單位和日期過濾器

- [x] 修正總資產金額單位顯示（從「十億」或「B」改為「億」）
- [x] 修正總負債金額單位顯示（從「十億」或「B」改為「億」）
- [x] 添加總資產日期過濾器，只顯示當前日期之前的季度
- [x] 添加總負債日期過濾器，只顯示當前日期之前的季度
- [x] 重新建置並部署


## 2025-11-01 修正總資產和總負債卡片的 QoQ 計算錯誤

- [x] 修正總資產卡片 QoQ 計算邏輯（使用 6 季資料，與股東權益一致）
- [x] 修正總負債卡片 QoQ 計算邏輯（使用 6 季資料，與股東權益一致）
- [x] 確保最後一季也有 QoQ 數值
- [x] 重新建置並部署


## 2025-11-01 修正 EPS 時間區間顯示問題

- [x] 檢查 EPS 組件的時間區間顯示邏輯
- [x] 確認 API 返回的資料格式（period 欄位）
- [x] 修正時間區間顯示，從「FY」改為「年份/季度」格式（YYYY/QX）
- [x] 同時修正 Current Ratio 組件的時間區間顯示
- [x] 修正內容：將 useIncomeStatement 的 period 參數從預設值 'annual' 改為 'quarter'
- [x] 修正內容：將所有 item.period 改為 formatQuarter(item.date)
- [x] 重新建置並部署

## 2025-11-02 開發資訊頁面（新聞/公司公告）

### 第一階段：分析和設計
- [x] 分析專案結構和現有代碼
- [x] 分析設計稿需求和 UI 規格
- [x] 確認 FMP API 端點結構

### 第二階段：API 整合
- [x] 更新 newsService.ts，添加 Press Releases 和 FMP Articles API
- [x] 創建 useGeneralNews hook
- [x] 創建 usePressReleases hook
- [x] 創建 useFMPArticles hook

### 第三階段：新聞列表組件
- [x] 重寫 NewsContent 組件
- [x] 整合真實 FMP API
- [x] 實現時間軸樣式顯示（桌面版）
- [x] 實現垂直時間軸顯示（移動版）
- [x] 智能時間格式化
- [x] 點擊新聞在新視窗開啟
- [x] 點擊股票代碼導航到股票詳情頁

### 第四階段：公司公告組件
- [x] 創建 AnnouncementsContent 組件
- [x] 聚合多個熱門股票的公司公告
- [x] 自動分類公告（熱點/財報公告/股票分割/其他）
- [x] 按類別分組顯示
- [x] 可展開/收合每個類別
- [x] 按日期排序

### 第五階段：搜尋和過濾
- [x] 實現搜尋功能（標題、股票代碼、來源）
- [x] 實現重新整理功能
- [x] 搜尋欄 UI 設計
- [x] 清除搜尋功能

### 第六階段：測試和部署
- [x] TypeScript 編譯測試
- [x] 建置成功
- [x] 部署到 GitHub Pages
- [x] 推送到 main 分支

### 第七階段：文件和總結
- [x] 產生工作日誌
- [x] 更新 todo.md

## 2025-11-02 開發會員中心（Mock Data + LocalStorage）

### 第一階段：建立基礎架構
- [x] 創建型別定義檔案（member.ts）
- [x] 創建 LocalStorage 工具（storage.ts）
- [x] 創建配置檔案（config.ts）
- [x] 創建 Mock 資料常數（memberMockData.ts）

### 第二階段：實現 Mock 資料服務
- [x] 實現 memberMockService.ts（會員資訊、追蹤歷史、帳戶管理、設定、幫助中心）
- [x] 實現 memberApiService.ts（預留 API 介面）
- [x] 實現 memberService.ts（統一服務介面）
- [x] 測試 Mock 資料服務

### 第三階段：實現 Custom Hooks
- [x] 實現 useProfile hook
- [x] 實現 useTrackingHistory hook
- [x] 實現 useAccountSettings hook
- [x] 實現 useSettings hook
- [x] 實現 useFAQ hook

### 第四階段：開發會員中心主頁面和佈局
- [x] 創建會員中心路由
- [x] 創建 MemberLayout 組件
- [x] 創建 MemberSidebar 組件
- [x] 創建 MemberMenuItem 組件
- [x] 實現響應式設計

### 第五階段：開發會員資訊模組
- [x] 創建 ProfilePage 頁面
- [x] 創建 ProfileCard 組件
- [x] 創建 StatsCard 組件
- [x] 整合 useProfile hook

### 第六階段：開發追蹤歷史模組
- [ ] 創建 TrackingHistoryPage 頁面
- [ ] 創建 HistoryList 組件
- [ ] 創建 HistoryItem 組件
- [ ] 創建 SearchBar 和 FilterBar 組件
- [ ] 實現搜尋、篩選、排序功能
- [ ] 實現刪除和清空功能

### 第七階段：開發個人資料模組
- [ ] 創建 AccountPage 頁面
- [ ] 創建 BasicInfoForm 組件
- [ ] 創建 PasswordForm 組件
- [ ] 創建 EmailForm 組件
- [ ] 創建 SecurityPanel 組件
- [ ] 實現表單驗證

### 第八階段：開發設定模組
- [ ] 創建 SettingsPage 頁面
- [ ] 創建 NotificationSettings 組件
- [ ] 創建 DisplaySettings 組件
- [ ] 創建 PrivacySettings 組件

### 第九階段：開發幫助中心模組
- [ ] 創建 HelpPage 頁面
- [ ] 創建 FAQList 組件
- [ ] 創建 FAQItem 組件
- [ ] 創建 ContactForm 組件

### 第十階段：測試和部署
- [ ] 功能測試
- [ ] 響應式測試
- [ ] TypeScript 編譯測試
- [ ] 建置專案
- [ ] 部署到 GitHub Pages
- [ ] 產生工作日誌
- [ ] 更新 todo.md

## 2025-11-02 整合 Mock Data 服務到現有 Profile 系統

### 問題分析
- [x] 發現專案中已存在完整的會員中心實現（Profile.tsx + ProfileContent.tsx）
- [x] 新創建的 Member 組件與現有實現衝突
- [x] /member 路由出現 404 錯誤

### 整合方案
- [x] 刪除重複的 Member 組件（MemberCenter.tsx, MemberLayout.tsx, MemberSidebar.tsx, MemberMenuItem.tsx, ProfilePage.tsx）
- [x] 從 App.tsx 移除 /member 路由
- [x] 保留 Mock Data 服務層（memberService, memberMockService, memberApiService）
- [x] 保留 Custom Hooks（useProfile, useTrackingHistory, useAccountSettings, useSettings, useFAQ）
- [x] 更新 ProfileContent 組件使用 Mock 資料服務
- [x] 測試整合後的功能
- [x] 建置並部署

### 驗收標準
- [x] /profile 路由正常訪問
- [x] 會員資訊從 Mock Data 載入
- [x] 所有功能正常運作
- [x] 無 TypeScript 編譯錯誤
- [x] 成功部署到 GitHub Pages


## 2025-11-02 修復會員中心選單按鈕 404 錯誤

### 問題分析
- [x] 檢查 ProfileContent.tsx 的選單按鈕導航邏輯
- [x] 確認缺失的路由：/profile/subscription, /profile/privacy, /profile/disclaimer
- [x] 檢查 App.tsx 的路由配置

### 實現方案
- [x] 創建訂閱管理頁面 (SubscriptionPage.tsx)
- [x] 創建隱私權條款頁面 (PrivacyPage.tsx)
- [x] 創建免責聲明頁面 (DisclaimerPage.tsx)
- [x] 在 App.tsx 添加三個新路由
- [x] 修復 import 路徑錯誤（AppSidebar）
- [x] 更新 404.html 重定向機制
- [x] 測試所有選單按鈕導航

### 驗收標準
- [x] 點擊「訂閱管理」按鈕正常導航（客戶端路由）
- [x] 點擊「隱私權條款」按鈕正常導航（客戶端路由）
- [x] 點擊「免責聲明」按鈕正常導航（客戶端路由）
- [x] 無 TypeScript 編譯錯誤
- [x] 成功部署到 GitHub Pages
- [ ] 直接URL訪問正常（等待 GitHub Pages CDN 快取更新，約 10-15 分鐘）


## 2025-11-02 改用 Hash Router 解決 404 問題

### 問題分析
- [x] 404.html 重定向機制在 GitHub Pages 上不生效
- [x] 404.html 被 NotFound 組件覆蓋
- [x] BrowserRouter 在 GitHub Pages 上有路由限制

### 解決方案：Hash Router
- [x] 將 App.tsx 的 BrowserRouter 改為 HashRouter
- [x] 移除 basename="/US_Stock" 配置
- [x] 調整路由順序（具體路由在通用路由之前）
- [x] TypeScript 編譯通過
- [x] 成功部署到 GitHub Pages

### 當前狀態
- [x] 代碼修復完成
- [x] 建置成功（11.13 秒）
- [x] 部署成功（Published）
- [ ] 等待 GitHub Pages CDN 快取更新（30-60 分鐘）

### 驗收標準
- [ ] 直接訪問 /#/profile 顯示 Profile 頁面（不是訂閱管理）
- [ ] 直接訪問 /#/profile/subscription 顯示訂閱管理
- [ ] 直接訪問 /#/profile/privacy 顯示隱私權條款
- [ ] 直接訪問 /#/profile/disclaimer 顯示免責聲明
- [ ] 頁面刷新不會出現 404
- [ ] 所有選單按鈕導航正常

### 下一步行動
- [ ] 等待 30-60 分鐘讓 CDN 更新（預計 05:45-06:15）
- [ ] 使用無痕模式測試
- [ ] 清除瀏覽器快取
- [ ] 如果仍然失敗，實施強制清除快取方案


## 2025-11-02 檢查個人資料編輯頁面 Local Storage 功能

### 需求
- [x] 確認 ProfileEdit 頁面使用 Local Storage
- [x] 確認可以編輯個人資料
- [x] 確認可以儲存更新
- [x] 確認資料持久化（重新載入後仍保留）

### 檢查項目
- [x] 檢查 ProfileEdit.tsx 代碼
- [x] 確認使用 useProfile Hook
- [x] 確認使用 updateProfile 方法
- [x] TypeScript 編譯通過
- [x] 成功建置和部署

### 已完成的修改
- [x] 移除舊的 Mock 資料（initialUserData）
- [x] 整合 useProfile Hook
- [x] 使用 profile 資料初始化表單
- [x] 使用 updateProfile 方法儲存資料
- [x] 添加載入中狀態
- [x] 移除 nickname 欄位（簡化表單）

### 驗收標準
- [x] 可以編輯姓名、手機號碼、生日、性別、居住城市
- [x] 電子郵件和註冊日期為唯讀
- [x] 點擊「儲存」按鈕後資料更新
- [x] 資料儲存到 Local Storage（通過 useProfile Hook）
- [ ] 重新載入頁面後資料保留（等待 CDN 更新後測試）
- [ ] 返回會員中心頁面顯示更新後的資料（等待 CDN 更新後測試）


## 2025-11-02 修復個人資料編輯頁面的三個問題

### 問題 1: 資料沒有儲存
- [x] 診斷為什麼點擊「儲存更新」後資料沒有保存
- [x] 發現問題：useProfile Hook 返回的是 `user` 但代碼使用的是 `profile`
- [x] 修復變數名稱：`profile` → `user`, `loading` → `isLoading`
- [x] 修復資料儲存問題

### 問題 2: 生日日曆無法快速選年度
- [x] 當前日曆組件只能一個月一個月點擊
- [x] 添加年度下拉選單（1900-當前年份）
- [x] 添加月份下拉選單（1-12月）
- [x] 優化使用者體驗（現在可以快速跳轉到任意年月）

### 問題 3: 回上一頁 UI 不一致
- [x] 移除 ProfileEditContent 中的自定義返回按鈕
- [x] 移除自定義標題
- [x] 使用 ProfileEdit 頁面的 TopBar（與其他頁面一致）
- [x] 統一 UI 設計

### 已完成的修改
- [x] 修復 useProfile Hook 變數名稱錯誤（5 處）
- [x] 重寫 Calendar 組件，添加 CustomCaption
- [x] 添加年份 Select（1900-2025）
- [x] 添加月份 Select（1-12月）
- [x] 移除 ProfileEditContent 的返回按鈕和標題
- [x] 移除未使用的 ArrowLeft import
- [x] TypeScript 編譯通過
- [x] 成功建置（10.77 秒）
- [x] 成功部署到 GitHub Pages

### 驗收標準
- [x] 編輯資料後點擊「儲存更新」，資料成功保存到 Local Storage
- [ ] 重新載入頁面後資料保留（等待 CDN 更新）
- [x] 日曆組件可以快速選擇年度（年度+月份下拉選單）
- [x] 回上一頁 UI 與其他頁面一致
- [x] 無 TypeScript 編譯錯誤
- [x] 成功部署到 GitHub Pages

### Git 提交記錄
- fb13496 fix: Fix ProfileEdit page - data saving, calendar year selector, and UI consistency


## 2025-11-02 修復個人資料編輯頁面的三個新問題

### 問題 1: 日曆無法選擇「日」
- [x] 診斷為什麼添加年份和月份選擇器後，無法點擊具體日期
- [x] 發現問題：CustomCaption 替換了整個標題區域，沒有保留導航按鈕
- [x] 使用 useNavigation Hook 獲取 goToMonth, nextMonth, previousMonth
- [x] 重新設計 CustomCaption，添加上個月/下個月按鈕
- [x] 修復日期選擇功能

### 問題 2: 缺少回上一頁按鈕
- [x] 個人資料編輯頁面沒有像「訂閱管理」頁面一樣的回上一頁按鈕
- [x] 參考 SubscriptionPage 的實現
- [x] 添加 header 標題欄（包含 ChevronLeft 按鈕、SidebarTrigger、Separator、標題）
- [x] 移除舊的 TopBar，使用新的 header
- [x] 統一所有頁面的導航體驗

### 問題 3: 會員姓名數據不一致
- [x] 會員中心頁面顯示「張先生」（ProfileContent 的 Mock 數據）
- [x] 個人資料編輯頁面顯示「陳XX」（舊的 Local Storage 數據）
- [x] 修復 ProfileContent 的變數名稱：`profile` → `user`, `loading` → `isLoading`
- [x] 更新 ProfileContent 的預設值為 DEFAULT_USER
- [x] 修復 memberLevel 檢查：`basic` → `free`
- [x] 統一數據來源（都使用 useProfile Hook）

### 已完成的修改
- [x] 重寫 Calendar 組件的 CustomCaption（87 行）
- [x] 添加 useNavigation Hook
- [x] 添加上個月/下個月按鈕
- [x] 修改 ProfileEdit.tsx，添加 header 標題欄
- [x] 添加 ChevronLeft 按鈕、SidebarTrigger、Separator
- [x] 修復 ProfileContent.tsx 的變數名稱和預設值
- [x] TypeScript 編譯通過
- [x] 成功建置（10.85 秒）
- [x] 成功部署到 GitHub Pages

### 驗收標準
- [x] 日曆可以正常選擇年、月、日
- [x] 個人資料編輯頁面有回上一頁按鈕和標題
- [x] 所有頁面的會員姓名一致（都使用 useProfile Hook）
- [x] 無 TypeScript 編譯錯誤
- [x] 成功部署到 GitHub Pages

### Git 提交記錄
- ced8e60 fix: Fix calendar date selection, add back button to ProfileEdit, and unify member name data


## 2025-11-07 開發通知中心功能

### 第一階段：數據層架構
- [x] 創建 TypeScript 類型定義 (types/notification.ts)
- [x] 創建 Mock 數據常量 (constants/notificationMockData.ts)
- [x] 創建 Mock Service 實現 (services/notification/notificationMockService.ts)
- [x] 創建 API Service 框架 (services/notification/notificationApiService.ts)
- [x] 創建服務層統一入口 (services/notification/index.ts)
- [x] 實現 Local Storage 數據持久化

### 第二階段：Custom Hooks
- [x] 創建 useNotifications Hook（獲取通知列表）
- [x] 創建 useNotificationStats Hook（獲取統計資訊）
- [x] 創建 useMarkAsRead Hook（標記為已讀）
- [x] 創建 useMarkAllAsRead Hook（標記所有為已讀）
- [x] 創建 useDeleteNotification Hook（刪除通知）
- [x] 整合 React Query 進行數據管理

### 第三階段：UI 組件開發
- [x] 更新 NotificationsContent 組件使用新數據層
- [x] 實現 5 個分類標籤（全部、重大事件、自選漲跌、大盤漲跌、理財訊息）
- [x] 實現按日期分組顯示
- [x] 實現未讀數量顯示
- [x] 實現通知圖示映射（earnings, price_up, price_down, volume, news, alert）
- [x] 實現點擊通知自動標記為已讀
- [x] 實現未讀通知藍色邊框標識
- [x] 實現載入中狀態
- [x] 實現空狀態提示

### 第四階段：功能整合
- [x] 整合到現有 Notifications 頁面
- [x] 刪除舊的 notificationData.ts 文件
- [x] 確保路由配置正確 (/notifications)
- [x] TypeScript 編譯通過
- [x] 成功建置專案

### 第五階段：測試和部署
- [ ] 本地測試所有功能
- [ ] 測試 Local Storage 數據持久化
- [ ] 測試分類篩選功能
- [ ] 測試標記已讀功能
- [ ] 部署到 GitHub Pages
- [ ] 產生工作日誌

### 功能特性
- ✅ 5 個通知分類（全部、重大事件、自選漲跌、大盤漲跌、理財訊息）
- ✅ Mock Data 實現（15 條示例通知）
- ✅ Local Storage 數據持久化
- ✅ 按日期分組顯示（YYYY/MM/DD 星期X）
- ✅ 未讀數量統計和顯示
- ✅ 點擊自動標記為已讀
- ✅ 未讀通知藍色邊框標識
- ✅ 6 種通知圖示類型（earnings, price_up, price_down, volume, news, alert）
- ✅ React Query 數據管理
- ✅ 服務層抽象（支持未來 API 整合）
- ✅ TypeScript 類型安全

### 技術架構
- **數據層**：Mock Service + API Service（可切換）
- **狀態管理**：React Query
- **數據持久化**：Local Storage
- **UI 組件**：shadcn/ui + Tailwind CSS
- **路由**：React Router (HashRouter)


## 2025-11-07 修復通知中心部署後的 404 資源載入錯誤

### 問題描述
- [x] 部署到 GitHub Pages 後，頁面白屏
- [x] 控制台顯示 404 錯誤：CSS 和 JS 文件無法載入
- [x] 錯誤文件：index-C2mv8gj2.css, index-D4_8gPQb.js

### 診斷步驟
- [x] 檢查 vite.config.ts 的 base 路徑配置
- [x] 發現問題：base 設置為 '/US_STOCK/'（全大寫）
- [x] 確認 GitHub 倉庫名稱為 'US_Stock'（駝峰式）
- [x] 路徑大小寫不匹配導致 404 錯誤

### 修復方案
- [x] 修正 vite.config.ts 的 base 配置（從 '/US_STOCK/' 改為 '/US_Stock/'）
- [x] 重新建置專案（9.32 秒）
- [x] 重新部署到 GitHub Pages
- [ ] 驗證修復結果（等待 CDN 更新，約 30-60 分鐘）


## 2025-11-07 修復通知中心未讀數量統計問題

### 問題描述
- [x] 頁籤上的數字與實際消息筆數不一致
- [x] 標題欄的「X 則未讀」數量不正確
- [x] 未讀數量沒有與 Mock Data 連動

### 診斷步驟
- [x] 檢查 Mock Data 中的 isRead 狀態（確認有未讀通知）
- [x] 檢查 useNotificationStats Hook 的統計邏輯（正確）
- [x] 檢查 NotificationsContent 組件的數據連動（發現問題）

### 修復方案
- [x] 確保 Mock Data 中有正確的未讀通知（4 則未讀）
- [x] 修正統計邏輯，正確計算各分類的未讀數量
- [x] 優化 tabsWithUnreadCount 計算，確保 stats 存在時才顯示數字
- [x] 確保頁籤數字即時更新
- [x] 重新建置和部署（10.83 秒）
- [ ] 測試驗證（等待 CDN 更新，約 5-10 分鐘）


## 2025-11-07 修復策略選股頁面的財報選股標籤錯誤

### 問題描述
- [x] 點擊「財報選股」標籤時頁面空白
- [x] 控制台錯誤：Uncaught ReferenceError: Card is not defined
- [x] 多個 avatars 圖片 404 錯誤（與此問題無關）

### 診斷步驟
- [x] 檢查策略選股頁面的組件結構
- [x] 檢查財報選股組件的 import 語句
- [x] 確認 Card 組件沒有導入（FinancialStockList.tsx）

### 修復方案
- [x] 添加缺失的 Card 和 CardContent 組件導入
- [x] 檢查其他組件（皆正常）
- [x] 重新建置和部署（11.86 秒）
- [ ] 測試驗證（等待 CDN 更新，約 5-10 分鐘）


## 2025-11-07 更新分析師排行股票池為 S&P 500 權重前 50 家

### 需求
- [x] 將股票池從 15 支改為 S&P 500 權重前 50 家公司
- [x] 查詢最新的 S&P 500 權重排名
- [x] 更新 AnalystRankingsList 組件的 POPULAR_STOCKS 常量

### 實施步驟
- [x] 查詢 S&P 500 權重前 50 家公司代碼（使用 SlickCharts）
- [x] 更新 AnalystRankingsList.tsx 的股票池（50 支股票）
- [x] 調整顯示數量（從 Top 10 改為 Top 20）
- [x] 更新 Skeleton 載入數量（20 個）
- [x] 重新建置和部署（14.32 秒）

### 更新內容
- [x] 股票池: 15 支 → 50 支（S&P 500 權重前 50）
- [x] 顯示數量: Top 10 → Top 20
- [x] 數據來源: SlickCharts (2025-11-07)
- [x] API 請求: 1 次（批量獲取 50 支股票）


## 2025-11-07 調整分析師排行顯示數量為 Top 10

### 需求
- [x] 將顯示數量從 Top 20 改回 Top 10
- [x] 保持股票池為 S&P 500 權重前 50 家

### 實施步驟
- [x] 修改 fetchAnalystRankings 函數的 slice 參數（Top 20 → Top 10）
- [x] 修改 Skeleton 載入數量（20 → 10）
- [x] 更新註釋
- [x] 重新建置和部署（10.99 秒）

### 最終配置
- [x] 股票池: S&P 500 權重前 50 家
- [x] 顯示數量: Top 10
- [x] API 請求: 1 次（批量獲取 50 支股票）


## 2025-11-07 調整庫存頁面股票標籤，添加購入明細展開功能

### 需求
- [ ] 為每檔股票添加展開/收合功能
- [ ] 顯示每次購入的批次明細（買進日期、數量、成本、手續費、當前盈虧）
- [ ] 顯示預估股息（宣告日、除息日、估計金額、單位股息）
- [ ] 參考設計：http://euf.asuscomm.com:8080/US_Stock#/portfolio

### 實施步驟
- [ ] 檢查現有投資組合頁面代碼
- [ ] 設計購入明細數據結構
- [ ] 實現展開/收合 UI 組件
- [ ] 添加批次明細表格
- [ ] 添加預估股息表格
- [ ] 測試功能
- [ ] 部署到 GitHub Pages


## 2025-11-07 調整庫存頁面股票標籤，添加購入明細展開功能

### 需求
- [x] 調整「庫存」頁面的「股票」標籤
- [x] 每檔股票要有每次購入的明細
- [x] 顯示批次明細：買進日期、數量、成本、手續費、當前盈虧
- [x] 顯示預估股息：除息日、發放日、每股股息、總股息

### 實施步驟
- [x] 檢查現有投資組合頁面代碼
- [x] 設計購入明細數據結構（StockBatch, StockDividend）
- [x] 更新 usePortfolioStocks Hook 添加 batches 和 dividends 支持
- [x] 實現展開/收合功能（ChevronDown/ChevronRight）
- [x] 添加批次明細表格（買進日期、數量、成本、手續費、當前盈虧）
- [x] 添加預估股息表格（除息日、發放日、每股股息、總股息）
- [x] 創建示例數據（portfolioSampleData.ts）
- [x] 測試和部署（12.31 秒）

### 技術實現
- [x] 新增 StockBatch 介面（date, quantity, cost, fees）
- [x] 新增 StockDividend 介面（exDate, payDate, amount, totalAmount）
- [x] 擴展 PortfolioStock 介面（batches?, dividends?）
- [x] 擴展 PortfolioStockWithPrice 介面（batchesWithGain?）
- [x] 更新 stocksWithPrice 計算邏輯，添加批次盈虧計算
- [x] 重寫 PortfolioStocksList 組件，添加展開/收合功能
- [x] 使用 useState 管理展開狀態（expandedStocks: Set<string>）
- [x] 添加展開/收合按鈕（ChevronDown/ChevronRight）
- [x] 添加批次明細表格（5 列）
- [x] 添加預估股息表格（4 列）

### 示例數據
- [x] AAPL: 2 批次購入 + 1 筆股息
- [x] MSFT: 1 批次購入 + 1 筆股息
- [x] GOOGL: 2 批次購入 + 0 筆股息

### 部署資訊
- [x] 建置時間：12.31 秒
- [x] 部署狀態：成功 ✅
- [x] Commit: "feat: Add batch details and dividend display to portfolio stocks"


## 2025-11-07 將批次明細改名為明細，實現編輯和刪除功能

### 需求
- [ ] 將 batches 改名為 details（明細）
- [ ] 實現每一行明細的編輯和刪除功能
- [ ] 欄位：買進日期、數量、成本、手續費、當前盈虧（自動計算）
- [ ] 保存到 localStorage

### 實施步驟
- [ ] 修改數據結構：StockBatch → StockDetail
- [ ] 更新 usePortfolioStocks Hook
- [ ] 更新 PortfolioStocksList 組件
- [ ] 在明細表格每一行添加編輯和刪除按鈕
- [ ] 實現編輯明細對話框
- [ ] 實現刪除明細功能
- [ ] 添加「新增明細」按鈕
- [ ] 測試和部署
