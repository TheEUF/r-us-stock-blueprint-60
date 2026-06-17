# US_Stock 專案開發規範文件

**版本**: 1.0
**日期**: 2025-10-24

## 1. 目的

本文件旨在為 `US_Stock` 專案建立一套統一的開發標準與規範，以確保程式碼的一致性、可讀性、可維護性，並提升團隊協作效率。所有參與本專案的開發人員均需遵守本規範。

## 2. 編碼風格與慣例

### 2.1 程式語言與語法

- **TypeScript**: 專案所有程式碼均需使用 TypeScript 編寫，以確保類型安全。
- **ESLint**: 專案已整合 ESLint 進行程式碼風格檢查。所有提交的程式碼必須通過 ESLint 檢查，不得有任何錯誤或警告。
- **命名規範**:
  - **變數與函數**: 使用小駝峰命名法 (camelCase)，例如 `marketIndices`, `fetchStockData`。
  - **元件與類型/介面**: 使用大駝峰命名法 (PascalCase)，例如 `StockDetailPage`, `PortfolioData`。
  - **常數**: 使用全大寫蛇形命名法 (UPPER_SNAKE_CASE)，例如 `API_BASE_URL`。
  - **檔案名稱**: 元件檔案使用 PascalCase (`MyComponent.tsx`)，其餘檔案使用 camelCase 或 kebab-case (`use-mobile.tsx`, `apiClient.ts`)。

### 2.2 類型安全

- **禁止使用 `any`**: 嚴格禁止在程式碼中使用 `any` 類型。應為所有變數、函數參數和回傳值定義明確的類型。
- **`tsconfig.json` 建議**: 建議將 `tsconfig.json` 中的 `noImplicitAny` 設為 `true`，以強制執行此規則。
- **介面與類型**: 優先使用 `interface` 定義物件結構，使用 `type` 定義聯合類型、元組或其他複雜類型。

## 3. 專案結構

開發人員應遵循現有的目錄結構，將新檔案放置於對應的目錄中：

- `src/components/`: 存放可重用的 React 元件。
  - `src/components/ui/`: 存放由 `shadcn/ui` 生成的基礎 UI 元件。
  - `src/components/`: 存放由基礎元件組合而成的業務邏輯元件。
- `src/pages/`: 存放與路由對應的頁面級元件。
- `src/contexts/`: 存放用於全域狀態管理的 React Context。
- `src/hooks/`: 存放自定義的 React Hooks，用於封裝可重用的邏輯。
- `src/data/`: **僅用於開發和測試**的模擬數據。所有生產環境的數據必須來自 API。
- `src/lib/`: 存放通用的輔助函數或工具類，例如 `utils.ts`。
- `src/services/` (建議新增): 建議新增此目錄，用於存放所有與後端 API 互動的函數。

## 4. 元件架構

- **單一職責原則**: 每個元件應只專注於一項功能。對於複雜的元件，應將其拆分為更小的、可管理的子元件。
- **容器與展示元件**: 遵循容器 (Container) 與展示 (Presentational) 元件的設計模式。頁面級元件 (`pages`) 和部分複雜元件作為容器，負責處理數據獲取、狀態管理等業務邏輯。而 `components/ui` 中的元件則作為純粹的展示元件，僅負責根據傳入的 `props` 渲染 UI。
- **Props**: 元件的 `props` 應定義清晰的 TypeScript 介面，並盡量提供預設值。

## 5. 狀態管理

根據狀態的範圍和生命週期，選擇合適的狀態管理方案：

- **本地狀態**: 對於僅在單一元件內部使用的狀態，使用 `useState`。
- **跨元件狀態**: 對於需要在多個巢狀元件間共享的簡單狀態，可以使用 `React Context`。但應避免在 Context 中存放頻繁更新的狀態，以防不必要的重新渲染。
- **伺服器狀態 (API 數據)**: **必須**使用 `TanStack Query` (`@tanstack/react-query`) 來管理所有與後端 API 相關的數據。這包括數據的獲取、快取、同步和更新。嚴禁手動使用 `fetch` 或 `axios` 搭配 `useState` 和 `useEffect` 來處理伺服器狀態。

## 6. 數據處理與 API 互動

- **API 服務層**: 建議在 `src/services/` 目錄下創建 API 服務層。每個服務檔案對應一個後端資源（例如 `stockService.ts`, `portfolioService.ts`），並導出與之互動的非同步函數。
- **環境變數**: 所有 API 的基礎 URL、金鑰 (API Key) 等敏感資訊**必須**存放在 `.env` 檔案中，並透過 `import.meta.env` 讀取。嚴禁將此類資訊硬編碼在程式碼中。
- **數據模型**: 所有 API 的請求和回應數據，以及應用程式內部使用的核心數據模型，都必須在 `src/types/` (建議新增) 目錄下定義對應的 TypeScript 介面。

## 7. 樣式

- **Tailwind CSS**: 專案統一使用 Tailwind CSS 進行樣式開發。所有樣式應盡可能使用 utility classes 實現。
- **避免自訂 CSS**: 盡量避免編寫傳統的 CSS 檔案。若需自訂樣式，應優先考慮擴展 `tailwind.config.ts` 中的 `theme` 物件。
- **動態樣式**: 使用 `clsx` 或 `tailwind-merge` 等函式庫來處理條件式的 CSS 類別，以保持程式碼的整潔。

## 8. Git 工作流程

- **分支模型**: 建議採用簡化的 GitFlow 模型：
  - `main`: 用於部署生產環境的穩定分支。
  - `develop`: 開發主分支，整合所有已完成的功能。
  - `feature/<feature-name>`: 開發新功能的分支，完成後合併至 `develop`。
  - `fix/<issue-name>`: 修復 bug 的分支，完成後合併至 `develop`。
- **Commit 訊息**: Commit 訊息應遵循「[Conventional Commits](https://www.conventionalcommits.org/)」規範，格式為 `<type>(<scope>): <subject>`。例如：
  - `feat(portfolio): add stock editing functionality`
  - `fix(ui): correct button alignment on mobile`
  - `docs(readme): update setup instructions`

## 9. 測試 (未來規劃)

- **單元測試**: 使用 `Vitest` 或 `Jest` 搭配 `React Testing Library` 對核心元件、Hooks 和工具函數進行單元測試。
- **整合測試**: 測試多個元件協同工作的場景。
- **端對端測試 (E2E)**: 使用 `Cypress` 或 `Playwright` 模擬真實使用者操作，測試完整的業務流程。
