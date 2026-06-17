# 停用 GitHub Actions 指南

## 問題說明

GitHub Actions 被配置為在每次 push 到 main 分支時自動部署，但它建置的是 `Source_Code` 目錄（舊版程式碼），導致每次都覆蓋我們手動部署的新版。

## 解決方案選項

### 方案 1：停用 GitHub Actions（推薦，最簡單）

1. 前往 GitHub 專案設定頁面：
   https://github.com/yungkeng/US_Stock/settings/actions

2. 在「Actions permissions」區域，選擇：
   - **「Disable Actions」**

3. 點擊「Save」儲存

4. 完成後告訴 AI，AI 會立即重新部署新版

### 方案 2：修改 GitHub Actions workflow（保留自動部署）

如果您希望保留 GitHub Actions 自動部署功能，需要修改 workflow 配置：

#### 步驟 1：在 GitHub 網頁編輯 workflow 檔案

1. 前往：https://github.com/yungkeng/US_Stock/blob/main/.github/workflows/deploy.yml

2. 點擊右上角的「Edit」（鉛筆圖示）

3. 找到這些行：
   ```yaml
   - name: Install pnpm
     uses: pnpm/action-setup@v2
     with:
       version: 8

   - name: Install dependencies
     run: cd Source_Code && pnpm install

   - name: Build
     run: cd Source_Code && pnpm run build

   - name: Deploy to gh-pages
     uses: peaceiris/actions-gh-pages@v3
     with:
       github_token: ${{ secrets.GITHUB_TOKEN }}
       publish_dir: ./Source_Code/dist
       publish_branch: gh-pages
   ```

4. 替換為：
   ```yaml
   - name: Install dependencies
     run: npm install

   - name: Build
     run: npm run build

   - name: Deploy to gh-pages
     uses: peaceiris/actions-gh-pages@v3
     with:
       github_token: ${{ secrets.GITHUB_TOKEN }}
       publish_dir: ./dist
       publish_branch: gh-pages
   ```

5. 點擊「Commit changes」

6. 完成後告訴 AI

### 方案 3：刪除 workflow 檔案（永久移除）

1. 前往：https://github.com/yungkeng/US_Stock/blob/main/.github/workflows/deploy.yml

2. 點擊右上角的「Delete file」（垃圾桶圖示）

3. 填寫 commit 訊息：「Remove GitHub Actions workflow」

4. 點擊「Commit changes」

5. 完成後告訴 AI

## 推薦方案

**建議使用方案 1（停用 GitHub Actions）**，原因：
- 最簡單，只需點擊一個按鈕
- 不需要修改程式碼
- 可以隨時重新啟用
- 避免未來的衝突

## 完成後

停用或修改完成後，請告訴 AI，AI 會：
1. 重新建置專案
2. 部署新版到 GitHub Pages
3. 驗證部署結果

---

**文檔版本**：1.0  
**建立時間**：2024-12-10 11:47:00
