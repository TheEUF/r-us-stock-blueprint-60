# 前端需求 API 規格文檔

**專案名稱**：美股輕鬆投（US Stock Investment Platform）  
**文檔版本**：1.0.0  
**最後更新**：2025-10-28  
**目標讀者**：後端開發團隊

---

## 📋 目錄

1. [文檔說明](#文檔說明)
2. [通用規範](#通用規範)
3. [認證相關 API](#認證相關-api)
4. [使用者相關 API](#使用者相關-api)
5. [市場數據 API](#市場數據-api)
6. [股票資訊 API](#股票資訊-api)
7. [自選股 API](#自選股-api)
8. [投資組合 API](#投資組合-api)
9. [策略進場 API](#策略進場-api)
10. [資訊/新聞 API](#資訊新聞-api)
11. [通知 API](#通知-api)
12. [錯誤代碼定義](#錯誤代碼定義)

---

## 文檔說明

### 目的

本文檔定義了「美股輕鬆投」前端應用所需的所有後端 API 規格，供協力廠商後端開發團隊參考實作。

### 範圍

- 所有 API 端點的請求/響應格式
- 認證機制
- 錯誤處理規範
- 數據格式定義

### 不包含

- 後端實作細節
- 資料庫設計
- 伺服器架構

---

## 通用規範

### Base URL

```
開發環境：https://api-dev.yourdomain.com
正式環境：https://api.yourdomain.com
```

### 請求格式

**Content-Type**：`application/json`

**通用 Headers**：
```
Content-Type: application/json
Authorization: Bearer {access_token}  // 需要認證的端點
```

### 響應格式

#### 成功響應

```json
{
  "success": true,
  "message": "操作成功",
  "data": {
    // 實際數據
  },
  "meta": {
    // 元數據（分頁、總數等）
    "page": 1,
    "pageSize": 20,
    "total": 100
  }
}
```

#### 錯誤響應

```json
{
  "success": false,
  "message": "錯誤訊息",
  "errorCode": "ERROR_CODE",
  "errors": [
    {
      "field": "email",
      "message": "電子郵件格式錯誤"
    }
  ]
}
```

### HTTP 狀態碼

| 狀態碼 | 說明 |
|--------|------|
| 200 | 請求成功 |
| 201 | 資源創建成功 |
| 400 | 請求參數錯誤 |
| 401 | 未認證或認證失敗 |
| 403 | 無權限訪問 |
| 404 | 資源不存在 |
| 429 | 請求過於頻繁 |
| 500 | 伺服器內部錯誤 |

### 認證機制

使用 **JWT (JSON Web Token)** 進行認證。

**流程**：
1. 使用者登入成功後，後端返回 `access_token` 和 `refresh_token`
2. 前端將 `access_token` 存儲在記憶體中
3. 每次請求需要認證的端點時，在 Header 中帶上 `Authorization: Bearer {access_token}`
4. `access_token` 過期時，使用 `refresh_token` 刷新

**Token 有效期**：
- `access_token`：15 分鐘
- `refresh_token`：7 天

### 分頁參數

需要分頁的端點使用以下查詢參數：

| 參數 | 類型 | 必填 | 說明 | 預設值 |
|------|------|------|------|--------|
| page | number | 否 | 頁碼（從 1 開始） | 1 |
| pageSize | number | 否 | 每頁數量 | 20 |

### 日期時間格式

統一使用 **ISO 8601** 格式：

```
2025-10-28T10:30:00Z
```

---

## 認證相關 API

### 1. 使用者註冊

**端點**：`POST /api/auth/register`

**說明**：註冊新使用者帳戶

**請求 Body**：
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!",
  "name": "張先生",
  "agreedToTerms": true
}
```

**請求參數說明**：

| 參數 | 類型 | 必填 | 說明 |
|------|------|------|------|
| email | string | 是 | 電子郵件，需符合 email 格式 |
| password | string | 是 | 密碼，至少 8 字元，包含大小寫字母、數字和特殊字元 |
| name | string | 否 | 使用者姓名，最多 50 字元 |
| agreedToTerms | boolean | 是 | 是否同意使用者條款，必須為 true |

**成功響應（201 Created）**：
```json
{
  "success": true,
  "message": "註冊成功，請檢查您的電子郵件以驗證帳戶",
  "data": {
    "userId": "usr_1234567890",
    "email": "user@example.com",
    "name": "張先生",
    "isVerified": false,
    "createdAt": "2025-10-28T10:30:00Z"
  }
}
```

**錯誤響應範例**：
```json
{
  "success": false,
  "message": "註冊失敗",
  "errorCode": "EMAIL_ALREADY_EXISTS",
  "errors": [
    {
      "field": "email",
      "message": "此電子郵件已被註冊"
    }
  ]
}
```

---

### 2. 使用者登入

**端點**：`POST /api/auth/login`

**說明**：使用者登入

**請求 Body**：
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!"
}
```

**請求參數說明**：

| 參數 | 類型 | 必填 | 說明 |
|------|------|------|------|
| email | string | 是 | 電子郵件 |
| password | string | 是 | 密碼 |

**成功響應（200 OK）**：
```json
{
  "success": true,
  "message": "登入成功",
  "data": {
    "user": {
      "userId": "usr_1234567890",
      "email": "user@example.com",
      "name": "張先生",
      "membershipLevel": "basic",
      "avatar": "https://cdn.example.com/avatars/user123.jpg",
      "isVerified": true
    },
    "tokens": {
      "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "expiresIn": 900
    }
  }
}
```

**錯誤響應範例**：
```json
{
  "success": false,
  "message": "登入失敗",
  "errorCode": "INVALID_CREDENTIALS"
}
```

---

### 3. 刷新 Token

**端點**：`POST /api/auth/refresh`

**說明**：使用 refresh token 獲取新的 access token

**請求 Body**：
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**成功響應（200 OK）**：
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 900
  }
}
```

---

### 4. 登出

**端點**：`POST /api/auth/logout`

**說明**：登出使用者（使 refresh token 失效）

**Headers**：需要 Authorization

**請求 Body**：
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**成功響應（200 OK）**：
```json
{
  "success": true,
  "message": "登出成功"
}
```

---

### 5. 驗證電子郵件

**端點**：`GET /api/auth/verify-email`

**說明**：驗證使用者的電子郵件地址

**Query Parameters**：

| 參數 | 類型 | 必填 | 說明 |
|------|------|------|------|
| token | string | 是 | 驗證 Token |

**成功響應（200 OK）**：
```json
{
  "success": true,
  "message": "電子郵件驗證成功",
  "data": {
    "userId": "usr_1234567890",
    "email": "user@example.com",
    "isVerified": true,
    "verifiedAt": "2025-10-28T11:00:00Z"
  }
}
```

---

### 6. 重新發送驗證信

**端點**：`POST /api/auth/resend-verification`

**說明**：重新發送電子郵件驗證信

**請求 Body**：
```json
{
  "email": "user@example.com"
}
```

**成功響應（200 OK）**：
```json
{
  "success": true,
  "message": "驗證信已重新發送，請檢查您的電子郵件"
}
```

---

### 7. 忘記密碼

**端點**：`POST /api/auth/forgot-password`

**說明**：發送密碼重設連結到使用者信箱

**請求 Body**：
```json
{
  "email": "user@example.com"
}
```

**成功響應（200 OK）**：
```json
{
  "success": true,
  "message": "密碼重設連結已發送到您的電子郵件"
}
```

---

### 8. 重設密碼

**端點**：`POST /api/auth/reset-password`

**說明**：使用 token 重設密碼

**請求 Body**：
```json
{
  "token": "reset_token_here",
  "newPassword": "NewSecurePassword123!"
}
```

**成功響應（200 OK）**：
```json
{
  "success": true,
  "message": "密碼重設成功"
}
```

---

## 使用者相關 API

### 1. 獲取當前使用者資訊

**端點**：`GET /api/users/me`

**說明**：獲取當前登入使用者的詳細資訊

**Headers**：需要 Authorization

**成功響應（200 OK）**：
```json
{
  "success": true,
  "data": {
    "userId": "usr_1234567890",
    "email": "user@example.com",
    "name": "張先生",
    "membershipLevel": "basic",
    "avatar": "https://cdn.example.com/avatars/user123.jpg",
    "isVerified": true,
    "createdAt": "2025-01-01T00:00:00Z",
    "lastLoginAt": "2025-10-28T10:00:00Z"
  }
}
```

---

### 2. 更新使用者資訊

**端點**：`PATCH /api/users/me`

**說明**：更新當前使用者的個人資訊

**Headers**：需要 Authorization

**請求 Body**：
```json
{
  "name": "張小明",
  "avatar": "https://cdn.example.com/avatars/new-avatar.jpg"
}
```

**請求參數說明**：

| 參數 | 類型 | 必填 | 說明 |
|------|------|------|------|
| name | string | 否 | 使用者姓名 |
| avatar | string | 否 | 大頭照 URL |

**成功響應（200 OK）**：
```json
{
  "success": true,
  "message": "個人資訊更新成功",
  "data": {
    "userId": "usr_1234567890",
    "email": "user@example.com",
    "name": "張小明",
    "avatar": "https://cdn.example.com/avatars/new-avatar.jpg"
  }
}
```

---

### 3. 更改密碼

**端點**：`POST /api/users/me/change-password`

**說明**：更改當前使用者的密碼

**Headers**：需要 Authorization

**請求 Body**：
```json
{
  "currentPassword": "OldPassword123!",
  "newPassword": "NewPassword123!"
}
```

**成功響應（200 OK）**：
```json
{
  "success": true,
  "message": "密碼更改成功"
}
```

---

### 4. 刪除帳戶

**端點**：`DELETE /api/users/me`

**說明**：刪除當前使用者的帳戶

**Headers**：需要 Authorization

**請求 Body**：
```json
{
  "password": "CurrentPassword123!",
  "confirmation": "DELETE"
}
```

**成功響應（200 OK）**：
```json
{
  "success": true,
  "message": "帳戶已成功刪除"
}
```

---

### 5. 上傳大頭照

**端點**：`POST /api/users/me/avatar`

**說明**：上傳使用者大頭照

**Headers**：
- Authorization: Bearer {token}
- Content-Type: multipart/form-data

**請求 Body**：
- `file`: 圖片檔案（支援 JPG、PNG，最大 5MB）

**成功響應（200 OK）**：
```json
{
  "success": true,
  "message": "大頭照上傳成功",
  "data": {
    "avatarUrl": "https://cdn.example.com/avatars/user123.jpg"
  }
}
```

---

## 市場數據 API

### 1. 獲取市場指數

**端點**：`GET /api/market/indices`

**說明**：獲取主要市場指數（道瓊指數、標普500、那斯達克、半導體ETF）

**成功響應（200 OK）**：
```json
{
  "success": true,
  "data": [
    {
      "symbol": "^DJI",
      "name": "道瓊指數",
      "value": 47890.97,
      "change": 346.38,
      "changePercent": 0.73,
      "updatedAt": "2025-10-28T16:00:00Z"
    },
    {
      "symbol": "^GSPC",
      "name": "標普500",
      "value": 6893.51,
      "change": 18.35,
      "changePercent": 0.27,
      "updatedAt": "2025-10-28T16:00:00Z"
    },
    {
      "symbol": "^IXIC",
      "name": "那斯達克",
      "value": 23792.66,
      "change": 155.21,
      "changePercent": 0.66,
      "updatedAt": "2025-10-28T16:00:00Z"
    },
    {
      "symbol": "SOXX",
      "name": "半導體ETF",
      "value": 305.36,
      "change": 1.28,
      "changePercent": 0.42,
      "updatedAt": "2025-10-28T16:00:00Z"
    }
  ]
}
```

**數據欄位說明**：

| 欄位 | 類型 | 說明 |
|------|------|------|
| symbol | string | 股票代碼 |
| name | string | 指數名稱 |
| value | number | 當前值 |
| change | number | 漲跌點數 |
| changePercent | number | 漲跌百分比 |
| updatedAt | string | 更新時間（ISO 8601） |

---

### 2. 獲取股票排行榜

**端點**：`GET /api/market/rankings`

**說明**：獲取各類股票排行榜

**Query Parameters**：

| 參數 | 類型 | 必填 | 說明 | 可選值 |
|------|------|------|------|--------|
| category | string | 是 | 排行類別 | `hot`（交易熱門）、`analyst`（分析師排行）、`five-power`（五力排行）、`momentum`（動能排行） |
| limit | number | 否 | 返回數量 | 預設 10，最大 50 |

**成功響應（200 OK）**：
```json
{
  "success": true,
  "data": {
    "category": "hot",
    "stocks": [
      {
        "symbol": "NVDA",
        "name": "NVIDIA Corporation",
        "price": 201.03,
        "change": 9.54,
        "changePercent": 4.98,
        "volume": 61182576,
        "marketCap": 4950000000000,
        "score": 95
      },
      {
        "symbol": "MSFT",
        "name": "Microsoft Corporation",
        "price": 542.07,
        "change": 10.55,
        "changePercent": 1.98,
        "volume": 45123456,
        "marketCap": 4020000000000,
        "score": 67
      }
    ]
  }
}
```

**數據欄位說明**：

| 欄位 | 類型 | 說明 |
|------|------|------|
| symbol | string | 股票代碼 |
| name | string | 公司名稱 |
| price | number | 當前價格 |
| change | number | 漲跌金額 |
| changePercent | number | 漲跌百分比 |
| volume | number | 成交量 |
| marketCap | number | 市值 |
| score | number | 評分（0-100） |

---

## 股票資訊 API

### 1. 獲取股票詳細資訊

**端點**：`GET /api/stocks/{symbol}`

**說明**：獲取單一股票的詳細資訊

**Path Parameters**：

| 參數 | 類型 | 必填 | 說明 |
|------|------|------|------|
| symbol | string | 是 | 股票代碼（例如：AAPL） |

**成功響應（200 OK）**：
```json
{
  "success": true,
  "data": {
    "symbol": "AAPL",
    "name": "Apple Inc.",
    "exchange": "NASDAQ",
    "price": 269.00,
    "change": -0.19,
    "changePercent": -0.07,
    "open": 270.50,
    "high": 271.20,
    "low": 268.50,
    "close": 269.19,
    "volume": 45123456,
    "marketCap": 4100000000000,
    "pe": 35.62,
    "eps": 7.55,
    "week52High": 275.00,
    "week52Low": 164.08,
    "dividendYield": 0.44,
    "beta": 1.24,
    "avgVolume": 52000000,
    "sharesOutstanding": 15244000000,
    "companyName": "Apple Inc.",
    "sector": "Technology",
    "industry": "Consumer Electronics",
    "website": "https://www.apple.com",
    "description": "Apple Inc. designs, manufactures, and markets smartphones...",
    "ceo": "Tim Cook",
    "founded": "1976-04-01",
    "employees": 164000,
    "headquarters": "Cupertino, CA",
    "updatedAt": "2025-10-28T16:00:00Z"
  }
}
```

---

### 2. 搜尋股票

**端點**：`GET /api/stocks/search`

**說明**：搜尋股票（支援股票代碼和公司名稱）

**Query Parameters**：

| 參數 | 類型 | 必填 | 說明 |
|------|------|------|------|
| q | string | 是 | 搜尋關鍵字 |
| limit | number | 否 | 返回數量，預設 10 |

**成功響應（200 OK）**：
```json
{
  "success": true,
  "data": [
    {
      "symbol": "AAPL",
      "name": "Apple Inc.",
      "exchange": "NASDAQ",
      "type": "stock"
    },
    {
      "symbol": "AAPD",
      "name": "Direxion Daily AAPL Bear 1X Shares",
      "exchange": "NYSE",
      "type": "etf"
    }
  ]
}
```

---

### 3. 獲取股票歷史價格

**端點**：`GET /api/stocks/{symbol}/history`

**說明**：獲取股票歷史價格數據

**Path Parameters**：

| 參數 | 類型 | 必填 | 說明 |
|------|------|------|------|
| symbol | string | 是 | 股票代碼 |

**Query Parameters**：

| 參數 | 類型 | 必填 | 說明 | 可選值 |
|------|------|------|------|--------|
| interval | string | 否 | 時間間隔 | `1min`, `5min`, `15min`, `30min`, `1hour`, `1day`, `1week`, `1month` |
| from | string | 否 | 開始日期（ISO 8601） | 例如：2025-01-01 |
| to | string | 否 | 結束日期（ISO 8601） | 例如：2025-10-28 |

**成功響應（200 OK）**：
```json
{
  "success": true,
  "data": {
    "symbol": "AAPL",
    "interval": "1day",
    "prices": [
      {
        "date": "2025-10-28T00:00:00Z",
        "open": 270.50,
        "high": 271.20,
        "low": 268.50,
        "close": 269.00,
        "volume": 45123456,
        "adjustedClose": 269.00
      },
      {
        "date": "2025-10-27T00:00:00Z",
        "open": 268.00,
        "high": 270.80,
        "low": 267.50,
        "close": 270.19,
        "volume": 52345678,
        "adjustedClose": 270.19
      }
    ]
  }
}
```

---

### 4. 獲取股票關鍵指標

**端點**：`GET /api/stocks/{symbol}/metrics`

**說明**：獲取股票的關鍵財務指標

**成功響應（200 OK）**：
```json
{
  "success": true,
  "data": {
    "symbol": "AAPL",
    "metrics": {
      "revenue": 391035000000,
      "netIncome": 96995000000,
      "grossMargin": 0.46,
      "operatingMargin": 0.30,
      "profitMargin": 0.25,
      "roe": 1.60,
      "roa": 0.28,
      "currentRatio": 0.98,
      "quickRatio": 0.82,
      "debtToEquity": 1.97,
      "freeCashFlow": 99584000000,
      "revenueGrowth": 0.02,
      "earningsGrowth": -0.03,
      "updatedAt": "2025-10-28T00:00:00Z"
    }
  }
}
```

---

## 自選股 API

### 1. 獲取自選股列表

**端點**：`GET /api/watchlists`

**說明**：獲取當前使用者的所有自選股群組

**Headers**：需要 Authorization

**成功響應（200 OK）**：
```json
{
  "success": true,
  "data": [
    {
      "groupId": "wl_group_1",
      "groupName": "群組一",
      "stocks": [
        {
          "symbol": "AAPL",
          "name": "Apple Inc.",
          "price": 269.00,
          "change": -0.19,
          "changePercent": -0.07,
          "addedAt": "2025-10-01T10:00:00Z"
        },
        {
          "symbol": "MSFT",
          "name": "Microsoft Corporation",
          "price": 542.07,
          "change": 10.55,
          "changePercent": 1.98,
          "addedAt": "2025-10-02T11:00:00Z"
        }
      ],
      "createdAt": "2025-10-01T00:00:00Z",
      "updatedAt": "2025-10-28T10:00:00Z"
    },
    {
      "groupId": "wl_group_2",
      "groupName": "群組二",
      "stocks": [],
      "createdAt": "2025-10-01T00:00:00Z",
      "updatedAt": "2025-10-01T00:00:00Z"
    }
  ]
}
```

---

### 2. 添加股票到自選股

**端點**：`POST /api/watchlists/{groupId}/stocks`

**說明**：添加股票到指定的自選股群組

**Headers**：需要 Authorization

**Path Parameters**：

| 參數 | 類型 | 必填 | 說明 |
|------|------|------|------|
| groupId | string | 是 | 群組 ID |

**請求 Body**：
```json
{
  "symbol": "NVDA"
}
```

**成功響應（201 Created）**：
```json
{
  "success": true,
  "message": "股票已添加到自選股",
  "data": {
    "groupId": "wl_group_1",
    "symbol": "NVDA",
    "addedAt": "2025-10-28T10:30:00Z"
  }
}
```

---

### 3. 從自選股移除股票

**端點**：`DELETE /api/watchlists/{groupId}/stocks/{symbol}`

**說明**：從指定群組移除股票

**Headers**：需要 Authorization

**Path Parameters**：

| 參數 | 類型 | 必填 | 說明 |
|------|------|------|------|
| groupId | string | 是 | 群組 ID |
| symbol | string | 是 | 股票代碼 |

**成功響應（200 OK）**：
```json
{
  "success": true,
  "message": "股票已從自選股移除"
}
```

---

### 4. 更新群組名稱

**端點**：`PATCH /api/watchlists/{groupId}`

**說明**：更新自選股群組名稱

**Headers**：需要 Authorization

**請求 Body**：
```json
{
  "groupName": "科技股"
}
```

**成功響應（200 OK）**：
```json
{
  "success": true,
  "message": "群組名稱已更新",
  "data": {
    "groupId": "wl_group_1",
    "groupName": "科技股"
  }
}
```

---

## 投資組合 API

### 1. 獲取投資組合總覽

**端點**：`GET /api/portfolio/overview`

**說明**：獲取投資組合總覽數據

**Headers**：需要 Authorization

**成功響應（200 OK）**：
```json
{
  "success": true,
  "data": {
    "totalValue": 3082264,
    "totalCost": 2847000,
    "totalProfit": 235264,
    "totalProfitPercent": 8.26,
    "todayProfit": 12500,
    "todayProfitPercent": 0.41,
    "assetAllocation": {
      "stocks": {
        "value": 2500000,
        "percent": 81.1
      },
      "bonds": {
        "value": 400000,
        "percent": 13.0
      },
      "structured": {
        "value": 182264,
        "percent": 5.9
      }
    },
    "updatedAt": "2025-10-28T16:00:00Z"
  }
}
```

---

### 2. 獲取持股列表

**端點**：`GET /api/portfolio/stocks`

**說明**：獲取股票持倉列表

**Headers**：需要 Authorization

**成功響應（200 OK）**：
```json
{
  "success": true,
  "data": [
    {
      "symbol": "NVDA",
      "name": "NVIDIA Corporation",
      "shares": 600,
      "avgCost": 145.00,
      "currentPrice": 193.53,
      "totalCost": 87000,
      "currentValue": 116118,
      "profit": 29118,
      "profitPercent": 33.47,
      "addedAt": "2024-01-15T00:00:00Z"
    },
    {
      "symbol": "FI",
      "name": "Fiserv, Inc.",
      "shares": 20000,
      "avgCost": 123.00,
      "currentPrice": 128.51,
      "totalCost": 2460000,
      "currentValue": 2570200,
      "profit": 110200,
      "profitPercent": 4.48,
      "addedAt": "2023-06-20T00:00:00Z"
    }
  ]
}
```

---

### 3. 添加持股

**端點**：`POST /api/portfolio/stocks`

**說明**：添加新的股票持倉

**Headers**：需要 Authorization

**請求 Body**：
```json
{
  "symbol": "AAPL",
  "shares": 100,
  "avgCost": 250.00,
  "purchaseDate": "2025-10-28"
}
```

**請求參數說明**：

| 參數 | 類型 | 必填 | 說明 |
|------|------|------|------|
| symbol | string | 是 | 股票代碼 |
| shares | number | 是 | 股數 |
| avgCost | number | 是 | 平均成本 |
| purchaseDate | string | 否 | 購買日期（YYYY-MM-DD） |

**成功響應（201 Created）**：
```json
{
  "success": true,
  "message": "持股已添加",
  "data": {
    "symbol": "AAPL",
    "shares": 100,
    "avgCost": 250.00,
    "addedAt": "2025-10-28T10:30:00Z"
  }
}
```

---

### 4. 更新持股

**端點**：`PATCH /api/portfolio/stocks/{symbol}`

**說明**：更新股票持倉資訊

**Headers**：需要 Authorization

**請求 Body**：
```json
{
  "shares": 150,
  "avgCost": 255.00
}
```

**成功響應（200 OK）**：
```json
{
  "success": true,
  "message": "持股已更新"
}
```

---

### 5. 刪除持股

**端點**：`DELETE /api/portfolio/stocks/{symbol}`

**說明**：刪除股票持倉

**Headers**：需要 Authorization

**成功響應（200 OK）**：
```json
{
  "success": true,
  "message": "持股已刪除"
}
```

---

## 策略進場 API

### 1. 獲取策略列表

**端點**：`GET /api/strategies`

**說明**：獲取所有可用的選股策略

**成功響應（200 OK）**：
```json
{
  "success": true,
  "data": [
    {
      "strategyId": "str_value_investing",
      "name": "價值投資",
      "description": "尋找被低估的優質公司",
      "category": "fundamental",
      "criteria": {
        "pe": { "max": 15 },
        "pb": { "max": 1.5 },
        "dividendYield": { "min": 0.02 }
      },
      "performance": {
        "1year": 0.15,
        "3year": 0.42,
        "5year": 0.68
      }
    },
    {
      "strategyId": "str_growth_investing",
      "name": "成長投資",
      "description": "投資高成長潛力的公司",
      "category": "fundamental",
      "criteria": {
        "revenueGrowth": { "min": 0.20 },
        "earningsGrowth": { "min": 0.15 }
      },
      "performance": {
        "1year": 0.25,
        "3year": 0.58,
        "5year": 0.95
      }
    }
  ]
}
```

---

### 2. 根據策略篩選股票

**端點**：`GET /api/strategies/{strategyId}/stocks`

**說明**：根據指定策略篩選符合條件的股票

**Path Parameters**：

| 參數 | 類型 | 必填 | 說明 |
|------|------|------|------|
| strategyId | string | 是 | 策略 ID |

**Query Parameters**：

| 參數 | 類型 | 必填 | 說明 |
|------|------|------|------|
| page | number | 否 | 頁碼 |
| pageSize | number | 否 | 每頁數量 |

**成功響應（200 OK）**：
```json
{
  "success": true,
  "data": {
    "strategyId": "str_value_investing",
    "strategyName": "價值投資",
    "stocks": [
      {
        "symbol": "BAC",
        "name": "Bank of America Corporation",
        "price": 45.20,
        "pe": 12.5,
        "pb": 1.2,
        "dividendYield": 0.025,
        "score": 85
      },
      {
        "symbol": "WFC",
        "name": "Wells Fargo & Company",
        "price": 58.30,
        "pe": 11.8,
        "pb": 1.1,
        "dividendYield": 0.028,
        "score": 82
      }
    ]
  },
  "meta": {
    "page": 1,
    "pageSize": 20,
    "total": 45
  }
}
```

---

## 資訊/新聞 API

### 1. 獲取新聞列表

**端點**：`GET /api/news`

**說明**：獲取財經新聞列表

**Query Parameters**：

| 參數 | 類型 | 必填 | 說明 | 可選值 |
|------|------|------|------|--------|
| category | string | 否 | 新聞分類 | `market`（市場）、`company`（公司）、`economy`（經濟）、`technology`（科技） |
| symbol | string | 否 | 股票代碼（獲取特定股票的新聞） | 例如：AAPL |
| page | number | 否 | 頁碼 | |
| pageSize | number | 否 | 每頁數量 | |

**成功響應（200 OK）**：
```json
{
  "success": true,
  "data": [
    {
      "newsId": "news_123456",
      "title": "蘋果發布新款 iPhone，市場反應熱烈",
      "summary": "蘋果公司今日發布了最新款 iPhone，搭載全新 A18 晶片...",
      "content": "完整新聞內容...",
      "category": "company",
      "source": "Bloomberg",
      "author": "John Doe",
      "imageUrl": "https://cdn.example.com/news/image123.jpg",
      "relatedSymbols": ["AAPL"],
      "publishedAt": "2025-10-28T09:00:00Z",
      "url": "https://example.com/news/123456"
    },
    {
      "newsId": "news_123457",
      "title": "美聯儲維持利率不變",
      "summary": "美國聯邦儲備委員會宣布維持基準利率在 5.25%-5.50% 區間...",
      "content": "完整新聞內容...",
      "category": "economy",
      "source": "Reuters",
      "author": "Jane Smith",
      "imageUrl": "https://cdn.example.com/news/image124.jpg",
      "relatedSymbols": [],
      "publishedAt": "2025-10-28T08:30:00Z",
      "url": "https://example.com/news/123457"
    }
  ],
  "meta": {
    "page": 1,
    "pageSize": 20,
    "total": 150
  }
}
```

---

### 2. 獲取單篇新聞詳情

**端點**：`GET /api/news/{newsId}`

**說明**：獲取新聞詳細內容

**Path Parameters**：

| 參數 | 類型 | 必填 | 說明 |
|------|------|------|------|
| newsId | string | 是 | 新聞 ID |

**成功響應（200 OK）**：
```json
{
  "success": true,
  "data": {
    "newsId": "news_123456",
    "title": "蘋果發布新款 iPhone，市場反應熱烈",
    "summary": "蘋果公司今日發布了最新款 iPhone，搭載全新 A18 晶片...",
    "content": "完整新聞內容（HTML 格式）...",
    "category": "company",
    "source": "Bloomberg",
    "author": "John Doe",
    "imageUrl": "https://cdn.example.com/news/image123.jpg",
    "relatedSymbols": ["AAPL"],
    "publishedAt": "2025-10-28T09:00:00Z",
    "url": "https://example.com/news/123456",
    "tags": ["Apple", "iPhone", "Technology"],
    "views": 15234
  }
}
```

---

## 通知 API

### 1. 獲取通知列表

**端點**：`GET /api/notifications`

**說明**：獲取當前使用者的通知列表

**Headers**：需要 Authorization

**Query Parameters**：

| 參數 | 類型 | 必填 | 說明 | 可選值 |
|------|------|------|------|--------|
| category | string | 否 | 通知分類 | `all`、`major`、`watchlist`、`market`、`financial`、`earnings` |
| isUnread | boolean | 否 | 只顯示未讀通知 | true/false |
| page | number | 否 | 頁碼 | |
| pageSize | number | 否 | 每頁數量 | |

**成功響應（200 OK）**：
```json
{
  "success": true,
  "data": [
    {
      "notificationId": "notif_123456",
      "title": "【財報公告通知】AMD 公布 EPS 0.50 美元，高於預期 78.57%",
      "content": "AMD 第三季財報表現亮眼，營收達 68.2 億美元，年增 18%，超出分析師預期。",
      "category": "earnings",
      "date": "2025-10-28",
      "time": "14:30",
      "isUnread": true,
      "url": "/stock/AMD",
      "createdAt": "2025-10-28T14:30:00Z"
    },
    {
      "notificationId": "notif_123457",
      "title": "【股價異動通知】AAPL 今日上漲 +5.2%",
      "content": "蘋果股價今日大漲，受惠於新款 iPhone 銷售超預期，盤中最高觸及 $185.50。",
      "category": "watchlist",
      "date": "2025-10-28",
      "time": "11:45",
      "isUnread": true,
      "url": "/stock/AAPL",
      "createdAt": "2025-10-28T11:45:00Z"
    },
    {
      "notificationId": "notif_123458",
      "title": "【大盤動態】標普 500 指數創歷史新高",
      "content": "美股三大指數全面上漲，標普 500 指數突破 4,800 點，科技股領漲。",
      "category": "market",
      "date": "2025-10-28",
      "time": "09:30",
      "isUnread": false,
      "url": null,
      "createdAt": "2025-10-28T09:30:00Z"
    }
  ],
  "meta": {
    "page": 1,
    "pageSize": 20,
    "total": 45,
    "unreadCount": 12
  }
}
```

---

### 2. 標記通知為已讀

**端點**：`PATCH /api/notifications/{notificationId}/read`

**說明**：將指定通知標記為已讀

**Headers**：需要 Authorization

**Path Parameters**：

| 參數 | 類型 | 必填 | 說明 |
|------|------|------|------|
| notificationId | string | 是 | 通知 ID |

**成功響應（200 OK）**：
```json
{
  "success": true,
  "message": "通知已標記為已讀"
}
```

---

### 3. 標記所有通知為已讀

**端點**：`POST /api/notifications/read-all`

**說明**：將所有通知標記為已讀

**Headers**：需要 Authorization

**成功響應（200 OK）**：
```json
{
  "success": true,
  "message": "所有通知已標記為已讀"
}
```

---

### 4. 刪除通知

**端點**：`DELETE /api/notifications/{notificationId}`

**說明**：刪除指定通知

**Headers**：需要 Authorization

**成功響應（200 OK）**：
```json
{
  "success": true,
  "message": "通知已刪除"
}
```

---

### 5. 獲取通知設定

**端點**：`GET /api/notifications/settings`

**說明**：獲取使用者的通知設定

**Headers**：需要 Authorization

**成功響應（200 OK）**：
```json
{
  "success": true,
  "data": {
    "pushNotifications": {
      "enabled": true,
      "watchlistAlerts": true,
      "marketAlerts": true,
      "financialAlerts": true
    },
    "emailNotifications": {
      "enabled": true,
      "weeklyReport": true,
      "priceAlerts": true
    }
  }
}
```

---

### 6. 更新通知設定

**端點**：`PATCH /api/notifications/settings`

**說明**：更新使用者的通知設定

**Headers**：需要 Authorization

**請求 Body**：
```json
{
  "pushNotifications": {
    "enabled": true,
    "watchlistAlerts": true,
    "marketAlerts": false,
    "financialAlerts": true
  }
}
```

**成功響應（200 OK）**：
```json
{
  "success": true,
  "message": "通知設定已更新"
}
```

---

## 錯誤代碼定義

### 認證相關錯誤

| 錯誤代碼 | HTTP 狀態 | 說明 |
|---------|----------|------|
| `INVALID_CREDENTIALS` | 401 | 電子郵件或密碼錯誤 |
| `EMAIL_ALREADY_EXISTS` | 400 | 電子郵件已被註冊 |
| `EMAIL_NOT_VERIFIED` | 403 | 電子郵件尚未驗證 |
| `INVALID_TOKEN` | 401 | Token 無效 |
| `TOKEN_EXPIRED` | 401 | Token 已過期 |
| `UNAUTHORIZED` | 401 | 未認證 |
| `FORBIDDEN` | 403 | 無權限訪問 |

### 驗證相關錯誤

| 錯誤代碼 | HTTP 狀態 | 說明 |
|---------|----------|------|
| `INVALID_EMAIL_FORMAT` | 400 | 電子郵件格式錯誤 |
| `WEAK_PASSWORD` | 400 | 密碼強度不足 |
| `PASSWORD_MISMATCH` | 400 | 密碼不一致 |
| `TERMS_NOT_AGREED` | 400 | 未同意使用者條款 |
| `INVALID_INPUT` | 400 | 輸入資料無效 |
| `MISSING_REQUIRED_FIELD` | 400 | 缺少必填欄位 |

### 資源相關錯誤

| 錯誤代碼 | HTTP 狀態 | 說明 |
|---------|----------|------|
| `RESOURCE_NOT_FOUND` | 404 | 資源不存在 |
| `STOCK_NOT_FOUND` | 404 | 股票不存在 |
| `USER_NOT_FOUND` | 404 | 使用者不存在 |
| `WATCHLIST_NOT_FOUND` | 404 | 自選股群組不存在 |
| `NOTIFICATION_NOT_FOUND` | 404 | 通知不存在 |

### 業務邏輯錯誤

| 錯誤代碼 | HTTP 狀態 | 說明 |
|---------|----------|------|
| `STOCK_ALREADY_IN_WATCHLIST` | 400 | 股票已在自選股中 |
| `WATCHLIST_FULL` | 400 | 自選股群組已滿 |
| `INSUFFICIENT_PERMISSIONS` | 403 | 權限不足 |
| `OPERATION_NOT_ALLOWED` | 403 | 操作不被允許 |

### 系統錯誤

| 錯誤代碼 | HTTP 狀態 | 說明 |
|---------|----------|------|
| `INTERNAL_SERVER_ERROR` | 500 | 伺服器內部錯誤 |
| `SERVICE_UNAVAILABLE` | 503 | 服務暫時無法使用 |
| `RATE_LIMIT_EXCEEDED` | 429 | 請求過於頻繁 |
| `DATABASE_ERROR` | 500 | 資料庫錯誤 |
| `EXTERNAL_API_ERROR` | 502 | 外部 API 錯誤 |

---

## 附錄

### A. Rate Limiting 規範

**限制規則**：

| 端點類型 | 限制 | 時間窗口 |
|---------|------|---------|
| 認證端點（註冊、登入） | 5 次 | 1 小時 |
| 一般 API | 100 次 | 1 分鐘 |
| 市場數據 API | 60 次 | 1 分鐘 |
| 搜尋 API | 30 次 | 1 分鐘 |

**超過限制時的響應**：
```json
{
  "success": false,
  "message": "請求過於頻繁，請稍後再試",
  "errorCode": "RATE_LIMIT_EXCEEDED",
  "retryAfter": 60
}
```

**Response Headers**：
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 45
X-RateLimit-Reset: 1698480000
```

---

### B. CORS 設定

**允許的來源**：
- 開發環境：`http://localhost:5173`
- 正式環境：`https://yourdomain.com`

**允許的方法**：
- GET
- POST
- PATCH
- DELETE
- OPTIONS

**允許的 Headers**：
- Content-Type
- Authorization

---

### C. 資料更新頻率

| 資料類型 | 更新頻率 |
|---------|---------|
| 市場指數 | 即時（延遲 < 1 秒） |
| 股票價格 | 即時（延遲 < 1 秒） |
| 股票詳細資訊 | 每日收盤後更新 |
| 財務指標 | 每季更新 |
| 新聞 | 即時更新 |
| 通知 | 即時推送 |

---

### D. 測試環境

**測試帳戶**：
```
Email: test@example.com
Password: TestPassword123!
```

**測試 API Key**（如果需要）：
```
API-Key: test_key_1234567890abcdef
```

---

### E. 聯絡資訊

**技術支援**：
- Email: api-support@yourdomain.com
- Slack: #api-integration

**API 文檔**：
- Swagger UI: https://api.yourdomain.com/docs
- Postman Collection: [連結]

---

**文檔版本**：1.0.0  
**最後更新**：2025-10-28  
**維護者**：前端開發團隊
