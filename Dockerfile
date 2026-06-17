# 多階段構建 - 第一階段：建構應用程式
FROM node:20-alpine AS builder

# 設定工作目錄
WORKDIR /app

# 複製 package.json 和 lock 文件
COPY package*.json ./

# 安裝依賴
RUN npm ci

# 複製源代碼
COPY . ./

# 構建生產版本
RUN npm run build

# 第二階段：使用 Nginx 提供靜態文件服務
FROM nginx:alpine

# 複製自定義 nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 從構建階段複製構建產物到 nginx 服務目錄（放在 US_Stock 子目錄）
COPY --from=builder /app/dist /usr/share/nginx/html/US_Stock

# 暴露端口
EXPOSE 80

# 啟動 nginx
CMD ["nginx", "-g", "daemon off;"]

