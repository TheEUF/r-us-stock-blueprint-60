# 會員註冊功能完整規劃文檔

## 📋 目錄

1. [功能概述](#功能概述)
2. [註冊流程](#註冊流程)
3. [UI 設計規範](#ui-設計規範)
4. [表單驗證規則](#表單驗證規則)
5. [後端 API 設計](#後端-api-設計)
6. [資料庫設計](#資料庫設計)
7. [安全性考量](#安全性考量)
8. [電子郵件驗證](#電子郵件驗證)
9. [錯誤處理](#錯誤處理)
10. [測試計劃](#測試計劃)

---

## 功能概述

### 目標

提供安全、簡單、友善的會員註冊流程，讓使用者能夠快速建立帳戶並開始使用美股輕鬆投平台。

### 核心需求

**必要功能**：
- 電子郵件註冊
- 密碼設定與驗證
- 電子郵件驗證
- 使用者協議同意
- 基本資料填寫

**進階功能**（未來擴展）：
- 第三方快速註冊（Google、Apple、Facebook）
- 手機號碼註冊
- 推薦碼系統
- 會員等級選擇

### 使用者旅程

```
訪客 → 點擊「註冊」→ 填寫註冊表單 → 送出註冊 → 
收到驗證信 → 點擊驗證連結 → 帳戶啟用 → 登入系統 → 完成
```

---

## 註冊流程

### 流程圖

```
┌─────────────────────────────────────────────────────────┐
│                    1. 訪問註冊頁面                       │
│                    /register                            │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│                    2. 填寫註冊表單                       │
│  ┌─────────────────────────────────────────────────┐   │
│  │ • 電子郵件                                       │   │
│  │ • 密碼                                           │   │
│  │ • 確認密碼                                       │   │
│  │ • 姓名（選填）                                   │   │
│  │ • 同意使用者協議（必選）                         │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│                    3. 前端驗證                           │
│  • 檢查必填欄位                                          │
│  • 驗證電子郵件格式                                      │
│  • 驗證密碼強度                                          │
│  • 確認兩次密碼一致                                      │
│  • 確認已勾選使用者協議                                  │
└─────────────────────────────────────────────────────────┘
                            ↓
                        驗證通過？
                    ┌───────┴───────┐
                   否                是
                    ↓                ↓
            ┌──────────────┐  ┌──────────────────────┐
            │ 顯示錯誤訊息 │  │ 4. 送出註冊請求      │
            │ 返回表單修改 │  │    POST /api/register│
            └──────────────┘  └──────────────────────┘
                                        ↓
                                ┌──────────────────────┐
                                │ 5. 後端處理          │
                                │ • 檢查電子郵件是否   │
                                │   已被註冊           │
                                │ • 密碼加密（bcrypt） │
                                │ • 建立使用者記錄     │
                                │ • 生成驗證 Token     │
                                │ • 發送驗證信         │
                                └──────────────────────┘
                                        ↓
                                註冊成功？
                            ┌───────┴───────┐
                           否                是
                            ↓                ↓
                    ┌──────────────┐  ┌──────────────────────┐
                    │ 返回錯誤訊息 │  │ 6. 顯示成功訊息      │
                    │ • 電子郵件   │  │    「請檢查您的信箱  │
                    │   已被使用   │  │    並點擊驗證連結」  │
                    │ • 系統錯誤   │  └──────────────────────┘
                    └──────────────┘            ↓
                                        ┌──────────────────────┐
                                        │ 7. 使用者收到驗證信  │
                                        │    點擊驗證連結      │
                                        │    /verify-email?    │
                                        │    token=xxx         │
                                        └──────────────────────┘
                                                ↓
                                        ┌──────────────────────┐
                                        │ 8. 後端驗證 Token    │
                                        │ • 檢查 Token 有效性  │
                                        │ • 更新帳戶狀態為     │
                                        │   已驗證             │
                                        └──────────────────────┘
                                                ↓
                                        ┌──────────────────────┐
                                        │ 9. 帳戶啟用成功      │
                                        │    自動登入或導向    │
                                        │    登入頁面          │
                                        └──────────────────────┘
```

### 詳細步驟說明

#### 步驟 1：訪問註冊頁面

**路由**：`/register`

**頁面元素**：
- 註冊表單
- 「已有帳戶？立即登入」連結
- 第三方註冊按鈕（未來功能）

#### 步驟 2：填寫註冊表單

**必填欄位**：
- 電子郵件
- 密碼
- 確認密碼
- 使用者協議勾選

**選填欄位**：
- 姓名
- 推薦碼（未來功能）

#### 步驟 3：前端即時驗證

**驗證時機**：
- 欄位失焦時（onBlur）
- 表單送出時（onSubmit）

**驗證項目**：
- 電子郵件格式
- 密碼強度
- 密碼一致性
- 協議勾選

#### 步驟 4：送出註冊請求

**API 端點**：`POST /api/auth/register`

**請求內容**：
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!",
  "name": "張先生",
  "agreedToTerms": true
}
```

#### 步驟 5：後端處理

**處理流程**：
1. 驗證請求資料
2. 檢查電子郵件是否已註冊
3. 密碼加密（bcrypt，成本因子 10）
4. 建立使用者記錄
5. 生成驗證 Token（JWT，有效期 24 小時）
6. 發送驗證信

#### 步驟 6：顯示成功訊息

**訊息內容**：
```
註冊成功！

我們已經寄送一封驗證信到您的電子郵件：
user@example.com

請點擊信中的驗證連結以啟用您的帳戶。

沒有收到信？
• 檢查垃圾郵件資料夾
• 重新發送驗證信
```

#### 步驟 7：電子郵件驗證

**驗證信內容**：
- 歡迎訊息
- 驗證連結（有效期 24 小時）
- 平台簡介
- 客服聯絡方式

**驗證連結**：
```
https://yourdomain.com/verify-email?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

#### 步驟 8：後端驗證 Token

**API 端點**：`GET /api/auth/verify-email?token=xxx`

**處理流程**：
1. 解析並驗證 Token
2. 檢查 Token 是否過期
3. 更新使用者狀態為已驗證
4. 記錄驗證時間

#### 步驟 9：帳戶啟用成功

**成功頁面**：
- 顯示成功訊息
- 自動倒數 3 秒後跳轉登入頁面
- 或提供「立即登入」按鈕

---

## UI 設計規範

### 註冊頁面佈局

#### 桌面版（1024px 以上）

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  ┌───────────────────┐  ┌───────────────────────────┐  │
│  │                   │  │                           │  │
│  │                   │  │   美股輕鬆投              │  │
│  │                   │  │                           │  │
│  │   左側圖片/插畫   │  │   建立您的帳戶            │  │
│  │                   │  │                           │  │
│  │   • 平台特色      │  │   [註冊表單]              │  │
│  │   • 使用者評價    │  │                           │  │
│  │   • 安全保證      │  │   • 電子郵件              │  │
│  │                   │  │   • 密碼                  │  │
│  │                   │  │   • 確認密碼              │  │
│  │                   │  │   • 姓名（選填）          │  │
│  │                   │  │   • 使用者協議            │  │
│  │                   │  │                           │  │
│  │                   │  │   [註冊按鈕]              │  │
│  │                   │  │                           │  │
│  │                   │  │   已有帳戶？立即登入      │  │
│  │                   │  │                           │  │
│  └───────────────────┘  └───────────────────────────┘  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

#### 移動版（768px 以下）

```
┌─────────────────────────┐
│                         │
│   [← 返回]              │
│                         │
│   美股輕鬆投            │
│   建立您的帳戶          │
│                         │
│   [註冊表單]            │
│                         │
│   • 電子郵件            │
│   • 密碼                │
│   • 確認密碼            │
│   • 姓名（選填）        │
│   • 使用者協議          │
│                         │
│   [註冊按鈕]            │
│                         │
│   已有帳戶？立即登入    │
│                         │
└─────────────────────────┘
```

### 表單欄位設計

#### 1. 電子郵件欄位

```typescript
<FormField
  label="電子郵件"
  type="email"
  placeholder="請輸入您的電子郵件"
  required
  autoComplete="email"
  icon={<Mail />}
  error={errors.email}
  helperText="我們將發送驗證信到此信箱"
/>
```

**視覺設計**：
- 左側圖示：信封圖示
- 佔位符：淺灰色文字
- 錯誤狀態：紅色邊框 + 錯誤訊息
- 成功狀態：綠色邊框 + 勾選圖示

#### 2. 密碼欄位

```typescript
<FormField
  label="密碼"
  type="password"
  placeholder="請設定您的密碼"
  required
  autoComplete="new-password"
  icon={<Lock />}
  showPasswordToggle
  error={errors.password}
  helperText="至少 8 個字元，包含大小寫字母和數字"
/>
```

**視覺設計**：
- 左側圖示：鎖頭圖示
- 右側按鈕：顯示/隱藏密碼
- 密碼強度指示器：
  - 弱：紅色
  - 中：黃色
  - 強：綠色

#### 3. 確認密碼欄位

```typescript
<FormField
  label="確認密碼"
  type="password"
  placeholder="請再次輸入密碼"
  required
  autoComplete="new-password"
  icon={<Lock />}
  showPasswordToggle
  error={errors.confirmPassword}
/>
```

#### 4. 姓名欄位（選填）

```typescript
<FormField
  label="姓名（選填）"
  type="text"
  placeholder="請輸入您的姓名"
  autoComplete="name"
  icon={<User />}
  error={errors.name}
/>
```

#### 5. 使用者協議勾選

```typescript
<Checkbox
  label={
    <>
      我已閱讀並同意
      <Link to="/terms">使用者條款</Link>
      和
      <Link to="/privacy">隱私權政策</Link>
    </>
  }
  required
  error={errors.agreedToTerms}
/>
```

### 註冊按鈕

```typescript
<Button
  type="submit"
  fullWidth
  size="lg"
  disabled={isSubmitting}
  loading={isSubmitting}
>
  {isSubmitting ? "註冊中..." : "建立帳戶"}
</Button>
```

**視覺設計**：
- 主題色背景（藍色 #0097DC）
- 白色文字
- 圓角按鈕
- 懸停效果：顏色加深
- 載入狀態：顯示旋轉圖示

### 已有帳戶連結

```typescript
<div className="text-center mt-4">
  <span className="text-gray-600">已有帳戶？</span>
  <Link to="/login" className="text-primary font-medium ml-2">
    立即登入
  </Link>
</div>
```

### 第三方註冊按鈕（未來功能）

```typescript
<div className="mt-6">
  <div className="relative">
    <div className="absolute inset-0 flex items-center">
      <div className="w-full border-t border-gray-300"></div>
    </div>
    <div className="relative flex justify-center text-sm">
      <span className="px-2 bg-white text-gray-500">或使用以下方式註冊</span>
    </div>
  </div>

  <div className="mt-6 grid grid-cols-3 gap-3">
    <Button variant="outline" onClick={handleGoogleSignup}>
      <GoogleIcon />
    </Button>
    <Button variant="outline" onClick={handleAppleSignup}>
      <AppleIcon />
    </Button>
    <Button variant="outline" onClick={handleFacebookSignup}>
      <FacebookIcon />
    </Button>
  </div>
</div>
```

---

## 表單驗證規則

### 前端驗證（即時驗證）

#### 1. 電子郵件驗證

**驗證規則**：
```typescript
const emailSchema = z.string()
  .min(1, "請輸入電子郵件")
  .email("請輸入有效的電子郵件格式")
  .max(255, "電子郵件長度不得超過 255 個字元");
```

**正則表達式**：
```typescript
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
```

**錯誤訊息**：
- 空值：「請輸入電子郵件」
- 格式錯誤：「請輸入有效的電子郵件格式」
- 過長：「電子郵件長度不得超過 255 個字元」

#### 2. 密碼驗證

**驗證規則**：
```typescript
const passwordSchema = z.string()
  .min(8, "密碼至少需要 8 個字元")
  .max(128, "密碼長度不得超過 128 個字元")
  .regex(/[a-z]/, "密碼必須包含至少一個小寫字母")
  .regex(/[A-Z]/, "密碼必須包含至少一個大寫字母")
  .regex(/[0-9]/, "密碼必須包含至少一個數字")
  .regex(/[^a-zA-Z0-9]/, "密碼必須包含至少一個特殊字元");
```

**密碼強度計算**：
```typescript
function calculatePasswordStrength(password: string): "weak" | "medium" | "strong" {
  let score = 0;
  
  // 長度評分
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  
  // 複雜度評分
  if (/[a-z]/.test(password)) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;
  
  if (score <= 2) return "weak";
  if (score <= 4) return "medium";
  return "strong";
}
```

**錯誤訊息**：
- 過短：「密碼至少需要 8 個字元」
- 缺少小寫：「密碼必須包含至少一個小寫字母」
- 缺少大寫：「密碼必須包含至少一個大寫字母」
- 缺少數字：「密碼必須包含至少一個數字」
- 缺少特殊字元：「密碼必須包含至少一個特殊字元」

#### 3. 確認密碼驗證

**驗證規則**：
```typescript
const confirmPasswordSchema = z.string()
  .min(1, "請再次輸入密碼");

// 使用 refine 檢查一致性
const registrationSchema = z.object({
  password: passwordSchema,
  confirmPassword: confirmPasswordSchema,
}).refine((data) => data.password === data.confirmPassword, {
  message: "兩次輸入的密碼不一致",
  path: ["confirmPassword"],
});
```

**錯誤訊息**：
- 空值：「請再次輸入密碼」
- 不一致：「兩次輸入的密碼不一致」

#### 4. 姓名驗證（選填）

**驗證規則**：
```typescript
const nameSchema = z.string()
  .max(50, "姓名長度不得超過 50 個字元")
  .optional();
```

**錯誤訊息**：
- 過長：「姓名長度不得超過 50 個字元」

#### 5. 使用者協議驗證

**驗證規則**：
```typescript
const agreedToTermsSchema = z.boolean()
  .refine((val) => val === true, {
    message: "請閱讀並同意使用者條款和隱私權政策",
  });
```

**錯誤訊息**：
- 未勾選：「請閱讀並同意使用者條款和隱私權政策」

### 完整表單 Schema

```typescript
import { z } from "zod";

export const registrationSchema = z.object({
  email: z.string()
    .min(1, "請輸入電子郵件")
    .email("請輸入有效的電子郵件格式")
    .max(255, "電子郵件長度不得超過 255 個字元"),
  
  password: z.string()
    .min(8, "密碼至少需要 8 個字元")
    .max(128, "密碼長度不得超過 128 個字元")
    .regex(/[a-z]/, "密碼必須包含至少一個小寫字母")
    .regex(/[A-Z]/, "密碼必須包含至少一個大寫字母")
    .regex(/[0-9]/, "密碼必須包含至少一個數字")
    .regex(/[^a-zA-Z0-9]/, "密碼必須包含至少一個特殊字元"),
  
  confirmPassword: z.string()
    .min(1, "請再次輸入密碼"),
  
  name: z.string()
    .max(50, "姓名長度不得超過 50 個字元")
    .optional(),
  
  agreedToTerms: z.boolean()
    .refine((val) => val === true, {
      message: "請閱讀並同意使用者條款和隱私權政策",
    }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "兩次輸入的密碼不一致",
  path: ["confirmPassword"],
});

export type RegistrationFormData = z.infer<typeof registrationSchema>;
```

### 後端驗證（伺服器端驗證）

**為什麼需要後端驗證？**
- 前端驗證可以被繞過
- 確保資料完整性
- 防止惡意請求

**後端驗證項目**：
1. 重新驗證所有前端驗證規則
2. 檢查電子郵件是否已被註冊
3. 檢查 IP 是否被限制（防止濫用）
4. 檢查請求頻率（Rate Limiting）

---

## 後端 API 設計

### API 端點列表

| 方法 | 端點 | 說明 |
|------|------|------|
| POST | `/api/auth/register` | 註冊新使用者 |
| GET | `/api/auth/verify-email` | 驗證電子郵件 |
| POST | `/api/auth/resend-verification` | 重新發送驗證信 |
| POST | `/api/auth/check-email` | 檢查電子郵件是否可用 |

### 1. 註冊 API

#### 請求

**端點**：`POST /api/auth/register`

**Headers**：
```
Content-Type: application/json
```

**Body**：
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!",
  "name": "張先生",
  "agreedToTerms": true
}
```

#### 響應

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

**錯誤響應（400 Bad Request）**：
```json
{
  "success": false,
  "message": "註冊失敗",
  "errors": [
    {
      "field": "email",
      "message": "此電子郵件已被註冊"
    }
  ]
}
```

**錯誤響應（429 Too Many Requests）**：
```json
{
  "success": false,
  "message": "請求過於頻繁，請稍後再試",
  "retryAfter": 60
}
```

#### 後端處理邏輯

```typescript
// POST /api/auth/register
async function registerUser(req: Request, res: Response) {
  try {
    // 1. 驗證請求資料
    const validatedData = registrationSchema.parse(req.body);
    
    // 2. 檢查電子郵件是否已被註冊
    const existingUser = await db.users.findOne({ 
      email: validatedData.email.toLowerCase() 
    });
    
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "註冊失敗",
        errors: [{
          field: "email",
          message: "此電子郵件已被註冊"
        }]
      });
    }
    
    // 3. 密碼加密
    const hashedPassword = await bcrypt.hash(validatedData.password, 10);
    
    // 4. 建立使用者記錄
    const user = await db.users.create({
      id: generateUserId(),
      email: validatedData.email.toLowerCase(),
      password: hashedPassword,
      name: validatedData.name || null,
      isVerified: false,
      membershipLevel: "basic",
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    
    // 5. 生成驗證 Token
    const verificationToken = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: "24h" }
    );
    
    // 6. 儲存驗證 Token
    await db.verificationTokens.create({
      userId: user.id,
      token: verificationToken,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 小時
    });
    
    // 7. 發送驗證信
    await sendVerificationEmail(user.email, verificationToken);
    
    // 8. 返回成功響應
    return res.status(201).json({
      success: true,
      message: "註冊成功，請檢查您的電子郵件以驗證帳戶",
      data: {
        userId: user.id,
        email: user.email,
        name: user.name,
        isVerified: user.isVerified,
        createdAt: user.createdAt,
      }
    });
    
  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({
      success: false,
      message: "伺服器錯誤，請稍後再試"
    });
  }
}
```

### 2. 驗證電子郵件 API

#### 請求

**端點**：`GET /api/auth/verify-email?token=xxx`

**Query Parameters**：
- `token`: 驗證 Token（必填）

#### 響應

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

**錯誤響應（400 Bad Request）**：
```json
{
  "success": false,
  "message": "驗證連結無效或已過期"
}
```

#### 後端處理邏輯

```typescript
// GET /api/auth/verify-email
async function verifyEmail(req: Request, res: Response) {
  try {
    const { token } = req.query;
    
    if (!token) {
      return res.status(400).json({
        success: false,
        message: "缺少驗證 Token"
      });
    }
    
    // 1. 驗證 Token
    const decoded = jwt.verify(token as string, process.env.JWT_SECRET!);
    
    // 2. 檢查 Token 是否存在且未過期
    const verificationToken = await db.verificationTokens.findOne({
      token: token as string,
      expiresAt: { $gt: new Date() }
    });
    
    if (!verificationToken) {
      return res.status(400).json({
        success: false,
        message: "驗證連結無效或已過期"
      });
    }
    
    // 3. 更新使用者狀態
    const user = await db.users.findByIdAndUpdate(
      verificationToken.userId,
      {
        isVerified: true,
        verifiedAt: new Date(),
        updatedAt: new Date(),
      },
      { new: true }
    );
    
    // 4. 刪除已使用的 Token
    await db.verificationTokens.deleteOne({ _id: verificationToken._id });
    
    // 5. 返回成功響應
    return res.status(200).json({
      success: true,
      message: "電子郵件驗證成功",
      data: {
        userId: user.id,
        email: user.email,
        isVerified: user.isVerified,
        verifiedAt: user.verifiedAt,
      }
    });
    
  } catch (error) {
    console.error("Email verification error:", error);
    return res.status(400).json({
      success: false,
      message: "驗證連結無效或已過期"
    });
  }
}
```

### 3. 重新發送驗證信 API

#### 請求

**端點**：`POST /api/auth/resend-verification`

**Headers**：
```
Content-Type: application/json
```

**Body**：
```json
{
  "email": "user@example.com"
}
```

#### 響應

**成功響應（200 OK）**：
```json
{
  "success": true,
  "message": "驗證信已重新發送，請檢查您的電子郵件"
}
```

**錯誤響應（400 Bad Request）**：
```json
{
  "success": false,
  "message": "此帳戶已經驗證過了"
}
```

**錯誤響應（404 Not Found）**：
```json
{
  "success": false,
  "message": "找不到此電子郵件的帳戶"
}
```

### 4. 檢查電子郵件可用性 API

#### 請求

**端點**：`POST /api/auth/check-email`

**Headers**：
```
Content-Type: application/json
```

**Body**：
```json
{
  "email": "user@example.com"
}
```

#### 響應

**成功響應（200 OK）**：
```json
{
  "success": true,
  "available": false,
  "message": "此電子郵件已被使用"
}
```

---

## 資料庫設計

### Users 表（使用者資料表）

**表名**：`users`

**Schema**：

| 欄位名稱 | 資料類型 | 說明 | 約束 |
|---------|---------|------|------|
| id | VARCHAR(50) | 使用者唯一識別碼 | PRIMARY KEY |
| email | VARCHAR(255) | 電子郵件 | UNIQUE, NOT NULL |
| password | VARCHAR(255) | 加密後的密碼 | NOT NULL |
| name | VARCHAR(50) | 使用者姓名 | NULLABLE |
| membershipLevel | ENUM | 會員等級 | NOT NULL, DEFAULT 'basic' |
| isVerified | BOOLEAN | 是否已驗證電子郵件 | NOT NULL, DEFAULT false |
| verifiedAt | TIMESTAMP | 驗證時間 | NULLABLE |
| avatar | VARCHAR(500) | 大頭照 URL | NULLABLE |
| createdAt | TIMESTAMP | 建立時間 | NOT NULL |
| updatedAt | TIMESTAMP | 更新時間 | NOT NULL |
| lastLoginAt | TIMESTAMP | 最後登入時間 | NULLABLE |

**索引**：
- PRIMARY KEY: `id`
- UNIQUE INDEX: `email`
- INDEX: `isVerified`
- INDEX: `createdAt`

**SQL 建表語句（PostgreSQL）**：

```sql
CREATE TABLE users (
  id VARCHAR(50) PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(50),
  membership_level VARCHAR(20) NOT NULL DEFAULT 'basic',
  is_verified BOOLEAN NOT NULL DEFAULT false,
  verified_at TIMESTAMP,
  avatar VARCHAR(500),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_login_at TIMESTAMP
);

CREATE INDEX idx_users_is_verified ON users(is_verified);
CREATE INDEX idx_users_created_at ON users(created_at);
```

### VerificationTokens 表（驗證 Token 表）

**表名**：`verification_tokens`

**Schema**：

| 欄位名稱 | 資料類型 | 說明 | 約束 |
|---------|---------|------|------|
| id | VARCHAR(50) | Token 唯一識別碼 | PRIMARY KEY |
| userId | VARCHAR(50) | 使用者 ID | FOREIGN KEY, NOT NULL |
| token | TEXT | JWT Token | NOT NULL |
| type | ENUM | Token 類型 | NOT NULL |
| expiresAt | TIMESTAMP | 過期時間 | NOT NULL |
| createdAt | TIMESTAMP | 建立時間 | NOT NULL |

**Token 類型**：
- `email_verification`: 電子郵件驗證
- `password_reset`: 密碼重設

**索引**：
- PRIMARY KEY: `id`
- INDEX: `userId`
- INDEX: `token`
- INDEX: `expiresAt`

**SQL 建表語句（PostgreSQL）**：

```sql
CREATE TABLE verification_tokens (
  id VARCHAR(50) PRIMARY KEY,
  user_id VARCHAR(50) NOT NULL,
  token TEXT NOT NULL,
  type VARCHAR(20) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_verification_tokens_user_id ON verification_tokens(user_id);
CREATE INDEX idx_verification_tokens_token ON verification_tokens(token);
CREATE INDEX idx_verification_tokens_expires_at ON verification_tokens(expires_at);
```

### UserProfiles 表（使用者個人資料表）（未來擴展）

**表名**：`user_profiles`

**Schema**：

| 欄位名稱 | 資料類型 | 說明 | 約束 |
|---------|---------|------|------|
| id | VARCHAR(50) | 個人資料唯一識別碼 | PRIMARY KEY |
| userId | VARCHAR(50) | 使用者 ID | FOREIGN KEY, UNIQUE, NOT NULL |
| phone | VARCHAR(20) | 手機號碼 | NULLABLE |
| dateOfBirth | DATE | 出生日期 | NULLABLE |
| country | VARCHAR(50) | 國家 | NULLABLE |
| timezone | VARCHAR(50) | 時區 | NULLABLE |
| language | VARCHAR(10) | 語言偏好 | NULLABLE |
| createdAt | TIMESTAMP | 建立時間 | NOT NULL |
| updatedAt | TIMESTAMP | 更新時間 | NOT NULL |

---

## 安全性考量

### 1. 密碼安全

**密碼加密**：
- 使用 bcrypt 進行密碼雜湊
- 成本因子（cost factor）設為 10
- 不儲存明文密碼

```typescript
import bcrypt from "bcrypt";

const saltRounds = 10;
const hashedPassword = await bcrypt.hash(password, saltRounds);
```

**密碼強度要求**：
- 最少 8 個字元
- 包含大寫字母
- 包含小寫字母
- 包含數字
- 包含特殊字元

### 2. Token 安全

**JWT Token**：
- 使用 HS256 演算法
- 設定合理的過期時間（24 小時）
- 使用強隨機密鑰

```typescript
import jwt from "jsonwebtoken";

const token = jwt.sign(
  { userId, email },
  process.env.JWT_SECRET!,
  { expiresIn: "24h" }
);
```

**Token 儲存**：
- 資料庫儲存 Token
- Token 使用後立即刪除
- 定期清理過期 Token

### 3. Rate Limiting（請求頻率限制）

**註冊端點限制**：
- 每個 IP 每小時最多 5 次註冊請求
- 每個電子郵件每天最多 3 次註冊請求

```typescript
import rateLimit from "express-rate-limit";

const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 小時
  max: 5, // 最多 5 次請求
  message: "請求過於頻繁，請稍後再試"
});

app.post("/api/auth/register", registerLimiter, registerUser);
```

### 4. CSRF 防護

**使用 CSRF Token**：
- 表單包含 CSRF Token
- 後端驗證 Token

```typescript
import csrf from "csurf";

const csrfProtection = csrf({ cookie: true });
app.post("/api/auth/register", csrfProtection, registerUser);
```

### 5. XSS 防護

**輸入清理**：
- 清理使用者輸入
- 避免直接渲染 HTML

```typescript
import DOMPurify from "isomorphic-dompurify";

const cleanName = DOMPurify.sanitize(name);
```

### 6. SQL Injection 防護

**使用參數化查詢**：
- 使用 ORM（如 Prisma、TypeORM）
- 避免字串拼接 SQL

```typescript
// ✅ 正確
const user = await db.users.findOne({ email });

// ❌ 錯誤
const user = await db.query(`SELECT * FROM users WHERE email = '${email}'`);
```

### 7. 電子郵件驗證

**防止濫用**：
- 限制驗證信發送頻率
- Token 只能使用一次
- Token 有過期時間

### 8. HTTPS

**強制使用 HTTPS**：
- 所有 API 請求必須使用 HTTPS
- 設定 HSTS Header

```typescript
app.use((req, res, next) => {
  if (!req.secure) {
    return res.redirect(`https://${req.headers.host}${req.url}`);
  }
  next();
});
```

---

## 電子郵件驗證

### 驗證信設計

#### 主旨

```
歡迎加入美股輕鬆投 - 請驗證您的電子郵件
```

#### 內容

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>驗證您的電子郵件</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
  <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
    <!-- Logo -->
    <div style="text-align: center; margin-bottom: 30px;">
      <img src="https://yourdomain.com/logo.png" alt="美股輕鬆投" style="height: 50px;">
    </div>
    
    <!-- 主要內容 -->
    <div style="background: #f9f9f9; padding: 30px; border-radius: 10px;">
      <h1 style="color: #0097DC; margin-top: 0;">歡迎加入美股輕鬆投！</h1>
      
      <p>親愛的 {{name}}，</p>
      
      <p>感謝您註冊美股輕鬆投。請點擊下方按鈕以驗證您的電子郵件地址：</p>
      
      <!-- 驗證按鈕 -->
      <div style="text-align: center; margin: 30px 0;">
        <a href="{{verificationLink}}" 
           style="display: inline-block; 
                  background: #0097DC; 
                  color: white; 
                  padding: 15px 40px; 
                  text-decoration: none; 
                  border-radius: 5px; 
                  font-weight: bold;">
          驗證電子郵件
        </a>
      </div>
      
      <p>或複製以下連結到瀏覽器：</p>
      <p style="word-break: break-all; color: #0097DC;">{{verificationLink}}</p>
      
      <p style="color: #666; font-size: 14px;">
        此驗證連結將在 24 小時後過期。
      </p>
    </div>
    
    <!-- 平台特色 -->
    <div style="margin-top: 30px;">
      <h2 style="color: #333;">開始您的投資之旅</h2>
      <ul style="list-style: none; padding: 0;">
        <li style="margin-bottom: 10px;">✓ 即時市場資訊</li>
        <li style="margin-bottom: 10px;">✓ 智能選股策略</li>
        <li style="margin-bottom: 10px;">✓ 投資組合管理</li>
        <li style="margin-bottom: 10px;">✓ 專業技術分析</li>
      </ul>
    </div>
    
    <!-- 幫助資訊 -->
    <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
      <p style="color: #666; font-size: 14px;">
        如果您沒有註冊此帳戶，請忽略此郵件。
      </p>
      <p style="color: #666; font-size: 14px;">
        需要幫助？請聯絡我們：<a href="mailto:support@yourdomain.com">support@yourdomain.com</a>
      </p>
    </div>
    
    <!-- Footer -->
    <div style="margin-top: 30px; text-align: center; color: #999; font-size: 12px;">
      <p>© 2025 美股輕鬆投. All rights reserved.</p>
      <p>
        <a href="https://yourdomain.com/privacy" style="color: #999;">隱私權政策</a> | 
        <a href="https://yourdomain.com/terms" style="color: #999;">使用條款</a>
      </p>
    </div>
  </div>
</body>
</html>
```

### 發送驗證信

```typescript
import nodemailer from "nodemailer";

async function sendVerificationEmail(email: string, token: string) {
  // 建立郵件傳輸器
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT!),
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });
  
  // 生成驗證連結
  const verificationLink = `${process.env.APP_URL}/verify-email?token=${token}`;
  
  // 郵件選項
  const mailOptions = {
    from: '"美股輕鬆投" <noreply@yourdomain.com>',
    to: email,
    subject: "歡迎加入美股輕鬆投 - 請驗證您的電子郵件",
    html: generateVerificationEmailHTML(verificationLink),
  };
  
  // 發送郵件
  await transporter.sendMail(mailOptions);
}
```

---

## 錯誤處理

### 前端錯誤處理

#### 1. 表單驗證錯誤

**顯示方式**：
- 欄位下方顯示錯誤訊息
- 欄位邊框變紅色
- 錯誤訊息使用紅色文字

```typescript
{errors.email && (
  <p className="text-red-500 text-sm mt-1">
    {errors.email.message}
  </p>
)}
```

#### 2. API 請求錯誤

**錯誤類型**：
- 網路錯誤
- 伺服器錯誤
- 業務邏輯錯誤

**處理方式**：
```typescript
try {
  const response = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    // 顯示錯誤訊息
    if (data.errors) {
      // 欄位特定錯誤
      data.errors.forEach((error) => {
        setError(error.field, { message: error.message });
      });
    } else {
      // 一般錯誤
      toast.error(data.message || "註冊失敗，請稍後再試");
    }
    return;
  }
  
  // 成功處理
  toast.success("註冊成功！請檢查您的電子郵件");
  navigate("/register-success");
  
} catch (error) {
  console.error("Registration error:", error);
  toast.error("網路錯誤，請檢查您的網路連線");
}
```

### 後端錯誤處理

#### 錯誤代碼定義

| 錯誤代碼 | HTTP 狀態 | 說明 |
|---------|----------|------|
| `EMAIL_ALREADY_EXISTS` | 400 | 電子郵件已被註冊 |
| `INVALID_EMAIL_FORMAT` | 400 | 電子郵件格式錯誤 |
| `WEAK_PASSWORD` | 400 | 密碼強度不足 |
| `TERMS_NOT_AGREED` | 400 | 未同意使用者條款 |
| `RATE_LIMIT_EXCEEDED` | 429 | 請求過於頻繁 |
| `INTERNAL_SERVER_ERROR` | 500 | 伺服器內部錯誤 |
| `INVALID_TOKEN` | 400 | 無效的驗證 Token |
| `TOKEN_EXPIRED` | 400 | Token 已過期 |

#### 統一錯誤響應格式

```typescript
interface ErrorResponse {
  success: false;
  message: string;
  errorCode?: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}
```

---

## 測試計劃

### 單元測試

#### 1. 表單驗證測試

```typescript
describe("Registration Form Validation", () => {
  test("應該拒絕無效的電子郵件格式", () => {
    const result = registrationSchema.safeParse({
      email: "invalid-email",
      password: "SecurePassword123!",
      confirmPassword: "SecurePassword123!",
      agreedToTerms: true,
    });
    
    expect(result.success).toBe(false);
  });
  
  test("應該拒絕弱密碼", () => {
    const result = registrationSchema.safeParse({
      email: "user@example.com",
      password: "weak",
      confirmPassword: "weak",
      agreedToTerms: true,
    });
    
    expect(result.success).toBe(false);
  });
  
  test("應該拒絕不一致的密碼", () => {
    const result = registrationSchema.safeParse({
      email: "user@example.com",
      password: "SecurePassword123!",
      confirmPassword: "DifferentPassword123!",
      agreedToTerms: true,
    });
    
    expect(result.success).toBe(false);
  });
  
  test("應該接受有效的註冊資料", () => {
    const result = registrationSchema.safeParse({
      email: "user@example.com",
      password: "SecurePassword123!",
      confirmPassword: "SecurePassword123!",
      agreedToTerms: true,
    });
    
    expect(result.success).toBe(true);
  });
});
```

#### 2. API 端點測試

```typescript
describe("POST /api/auth/register", () => {
  test("應該成功註冊新使用者", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        email: "newuser@example.com",
        password: "SecurePassword123!",
        agreedToTerms: true,
      });
    
    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.email).toBe("newuser@example.com");
  });
  
  test("應該拒絕已存在的電子郵件", async () => {
    // 先註冊一次
    await request(app)
      .post("/api/auth/register")
      .send({
        email: "existing@example.com",
        password: "SecurePassword123!",
        agreedToTerms: true,
      });
    
    // 再次註冊相同電子郵件
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        email: "existing@example.com",
        password: "SecurePassword123!",
        agreedToTerms: true,
      });
    
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });
});
```

### 整合測試

#### 完整註冊流程測試

```typescript
describe("Complete Registration Flow", () => {
  test("應該完成完整的註冊和驗證流程", async () => {
    // 1. 註冊
    const registerResponse = await request(app)
      .post("/api/auth/register")
      .send({
        email: "test@example.com",
        password: "SecurePassword123!",
        agreedToTerms: true,
      });
    
    expect(registerResponse.status).toBe(201);
    
    // 2. 獲取驗證 Token（從測試資料庫）
    const token = await getVerificationToken("test@example.com");
    
    // 3. 驗證電子郵件
    const verifyResponse = await request(app)
      .get(`/api/auth/verify-email?token=${token}`);
    
    expect(verifyResponse.status).toBe(200);
    expect(verifyResponse.body.data.isVerified).toBe(true);
  });
});
```

### E2E 測試（使用 Playwright）

```typescript
import { test, expect } from "@playwright/test";

test("使用者註冊流程", async ({ page }) => {
  // 1. 訪問註冊頁面
  await page.goto("/register");
  
  // 2. 填寫表單
  await page.fill('input[name="email"]', "test@example.com");
  await page.fill('input[name="password"]', "SecurePassword123!");
  await page.fill('input[name="confirmPassword"]', "SecurePassword123!");
  await page.check('input[name="agreedToTerms"]');
  
  // 3. 送出表單
  await page.click('button[type="submit"]');
  
  // 4. 驗證成功訊息
  await expect(page.locator(".success-message")).toBeVisible();
  await expect(page.locator(".success-message")).toContainText("請檢查您的電子郵件");
});
```

---

## 實作優先級

### 第一階段（核心功能）

**優先級：高**

- [ ] 建立註冊頁面 UI
- [ ] 實作前端表單驗證
- [ ] 建立註冊 API 端點
- [ ] 實作密碼加密
- [ ] 建立資料庫 Schema
- [ ] 實作基本錯誤處理

### 第二階段（電子郵件驗證）

**優先級：高**

- [ ] 實作驗證 Token 生成
- [ ] 設定郵件服務
- [ ] 設計驗證信模板
- [ ] 實作驗證 API 端點
- [ ] 建立驗證成功頁面

### 第三階段（安全性強化）

**優先級：中**

- [ ] 實作 Rate Limiting
- [ ] 實作 CSRF 防護
- [ ] 實作 XSS 防護
- [ ] 加強密碼驗證
- [ ] 實作重新發送驗證信功能

### 第四階段（使用者體驗優化）

**優先級：中**

- [ ] 實作密碼強度指示器
- [ ] 實作即時電子郵件可用性檢查
- [ ] 優化錯誤訊息
- [ ] 實作載入狀態動畫
- [ ] 實作成功動畫

### 第五階段（進階功能）

**優先級：低**

- [ ] 實作第三方註冊（Google）
- [ ] 實作第三方註冊（Apple）
- [ ] 實作第三方註冊（Facebook）
- [ ] 實作手機號碼註冊
- [ ] 實作推薦碼系統

---

## 總結

這份會員註冊功能規劃文檔涵蓋了從 UI 設計、表單驗證、API 設計、資料庫設計到安全性考量的所有面向。

**核心要點**：

1. **使用者體驗優先**：簡單、直觀的註冊流程
2. **安全性第一**：密碼加密、Token 驗證、Rate Limiting
3. **完整的驗證機制**：電子郵件驗證確保帳戶真實性
4. **清晰的錯誤處理**：友善的錯誤訊息引導使用者
5. **可擴展性**：預留第三方登入等進階功能的空間

**下一步行動**：

1. 審查並確認此規劃
2. 建立開發任務清單
3. 開始第一階段開發
4. 持續測試與優化

---

**文檔版本**：1.0.0  
**最後更新**：2025-10-28  
**維護者**：開發團隊
