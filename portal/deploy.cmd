@echo off
chcp 65001 >nul
:: ============================================
:: 名辉家具 Portal - Windows 一键部署脚本
:: 
:: 使用方式:
::   deploy.cmd           开发环境部署
::   deploy.cmd prod      生产环境部署
::   deploy.cmd down      停止并删除容器
::   deploy.cmd logs      查看日志
::   deploy.cmd rebuild   重新构建并部署
:: ============================================

setlocal enabledelayedexpansion

echo ============================================
echo   名辉家具 Portal - Docker 部署工具
echo ============================================
echo.

if "%1"=="" set "ACTION=up"
if not "%1"=="" set "ACTION=%1"

if "%ACTION%"=="up" (
    echo [1/4] 构建镜像...
    docker compose build --no-cache
    
    echo.
    echo [2/4] 启动容器...
    docker compose up -d
    
    echo.
    echo [3/4] 等待服务就绪...
    timeout /t 3 /nobreak >nul
    
    echo.
    echo [4/4] 检查状态...
    docker compose ps
    
    echo.
    echo ✓ 部署完成！
    echo 访问地址: http://localhost:%PORT%
) else if "%ACTION%"=="prod" (
    echo [生产模式] 构建并部署...
    docker compose -f docker-compose.yml -f docker-compose.prod.yml build --no-cache
    docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d
    
    echo.
    echo ✓ 生产环境部署完成！
    echo 访问地址: http://localhost:%PORT%
) else if "%ACTION%"=="down" (
    echo 停止并清理容器...
    docker compose down --remove-orphans
    echo ✓ 已停止
) else if "%ACTION%"=="logs" (
    echo 查看日志 (Ctrl+C 退出)...
    docker compose logs -f --tail=100
) else if "%ACTION%"=="rebuild" (
    echo [1/3] 停止旧容器...
    docker compose down
    
    echo [2/3] 重新构建镜像...
    docker compose build --no-cache
    
    echo [3/3] 启动新容器...
    docker compose up -d
    
    echo.
    echo ✓ 重建完成！
) else if "%ACTION%"=="status" (
    docker compose ps
    echo.
    docker compose logs --tail=20
) else if "%ACTION%"=="clean" (
    echo 清理所有资源...
    docker compose down --rmi all --volumes --remove-orphans
    docker system prune -f
    echo ✓ 清理完成
) else (
    echo 用法: %~nx0 {up^|prod^|down^|logs^|rebuild^|status^|clean}
    echo.
    echo 命令说明:
    echo   up       启动开发环境（默认）
    echo   prod     启动生产环境（带资源限制）
    echo   down     停止并删除容器
    echo   logs     查看实时日志
    echo   rebuild  重新构建并启动
    echo   status   查看运行状态和最近日志
    echo   clean    清理所有Docker资源
)

endlocal
