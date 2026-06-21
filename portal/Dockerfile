# ============================================
# 名辉家具前端 Portal - Docker 多阶段构建
# Stage 1: Node.js 构建阶段
# Stage 2: Nginx 生产服务阶段
# ============================================

# ---------- 构建阶段 ----------
FROM node:20-alpine AS builder

WORKDIR /app

# 复制依赖定义文件（利用 Docker 缓存层）
COPY package.json package-lock.json ./

# 安装生产依赖（仅安装，不运行）
RUN npm ci --only=production=false

# 复制源代码
COPY . .

# 设置环境变量
ENV NODE_ENV=production
ENV VITE_API_BASE_URL=/api

# 构建项目
RUN npm run build

# ---------- 生产阶段 ----------
FROM nginx:1.25-alpine AS production

# 安装必要工具
RUN apk add --no-cache tzdata && \
    cp /usr/share/zoneinfo/Asia/Shanghai /etc/localtime && \
    echo "Asia/Shanghai" > /etc/timezone && \
    apk del tzdata

# 移除默认 Nginx 配置
RUN rm /etc/nginx/conf.d/default.conf

# 复制自定义 Nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 从构建阶段复制产物到 Nginx 目录
COPY --from=builder /app/dist /usr/share/nginx/html

# 暴露端口
EXPOSE 80

# 健康检查
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:80/ || exit 1

# 启动 Nginx
CMD ["nginx", "-g", "daemon off;"]
