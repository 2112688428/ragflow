#!/bin/bash
# ============================================
# 名辉家具 Portal - 一键部署脚本
# 
# 使用方式:
#   ./deploy.sh           # 开发环境部署
#   ./deploy.sh prod      # 生产环境部署
#   ./deploy.sh down      # 停止并删除容器
#   ./deploy.sh logs      # 查看日志
#   ./deploy.sh rebuild   # 重新构建并部署
# ============================================

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 项目信息
PROJECT_NAME="minghui-portal"
IMAGE_NAME="minghui-portal"

echo -e "${BLUE}============================================${NC}"
echo -e "${BLUE}  名辉家具 Portal - Docker 部署工具${NC}"
echo -e "${BLUE}============================================${NC}"

case "${1:-up}" in
    up|start)
        echo -e "${YELLOW}[1/4] 构建镜像...${NC}"
        docker compose build --no-cache
        
        echo -e "${YELLOW}[2/4] 启动容器...${NC}"
        docker compose up -d
        
        echo -e "${YELLOW}[3/4] 等待服务就绪...${NC}"
        sleep 3
        
        echo -e "${YELLOW}[4/4] 检查状态...${NC}"
        docker compose ps
        
        echo ""
        echo -e "${GREEN}✅ 部署完成！${NC}"
        echo -e "访问地址: ${BLUE}http://localhost:${PORT:-3000}${NC}"
        ;;
        
    prod)
        echo -e "${YELLOW}[生产模式] 构建并部署...${NC}"
        docker compose -f docker-compose.yml -f docker-compose.prod.yml build --no-cache
        docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d
        
        echo ""
        echo -e "${GREEN}✅ 生产环境部署完成！${NC}"
        echo -e "访问地址: ${BLUE}http://localhost:${PORT:-3000}${NC}"
        ;;
        
    down|stop)
        echo -e "${YELLOW}停止并清理容器...${NC}"
        docker compose down --remove-orphans
        echo -e "${GREEN}✅ 已停止${NC}"
        ;;
        
    logs)
        echo -e "${YELLOW}查看日志 (Ctrl+C 退出)...${NC}"
        docker compose logs -f --tail=100
        ;;
        
    rebuild)
        echo -e "${YELLOW}[1/3] 停止旧容器...${NC}"
        docker compose down
        
        echo -e "${YELLOW}[2/3] 重新构建镜像...${NC}"
        docker compose build --no-cache
        
        echo -e "${YELLOW}[3/3] 启动新容器...${NC}"
        docker compose up -d
        
        echo ""
        echo -e "${GREEN}✅ 重建完成！${NC}"
        echo -e "访问地址: ${BLUE}http://localhost:${PORT:-3000}${NC}"
        ;;
        
    status)
        docker compose ps
        echo ""
        docker compose logs --tail=20
        ;;
        
    clean)
        echo -e "${YELLOW}清理所有资源（镜像+卷+容器）...${NC}"
        docker compose down --rmi all --volumes --remove-orphans
        docker system prune -f
        echo -e "${GREEN}✅ 清理完成${NC}"
        ;;
        
    *)
        echo "用法: $0 {up|prod|down|logs|rebuild|status|clean}"
        echo ""
        echo "命令说明:"
        echo "  up       启动开发环境（默认）"
        echo "  prod     启动生产环境（带资源限制）"
        echo "  down     停止并删除容器"
        echo "  logs     查看实时日志"
        echo "  rebuild  重新构建并启动"
        echo "  status   查看运行状态和最近日志"
        echo "  clean    清理所有Docker资源"
        exit 1
        ;;
esac
