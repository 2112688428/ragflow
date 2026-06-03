<div align="center">
<a href="#">
<img src="web/src/assets/logo-with-text.svg" width="520" alt="ragflow logo">
</a>

<h3>RAGFlow Enterprise — 企业级知识库平台（二次开发版）</h3>
<p>基于 <a href="https://github.com/infiniflow/ragflow">RAGFlow</a> 深度定制，面向企业级场景优化的 RAG 引擎</p>
</div>

<p align="center">
  <a href="./README.md"><img alt="README in English" src="https://img.shields.io/badge/English-DBEDFA"></a>
  <a href="./README_zh.md"><img alt="简体中文版自述文件" src="https://img.shields.io/badge/简体中文-DBEDFA"></a>
</p>

<p align="center">
    <a href="#-项目特色"><img alt="Project Features" src="https://img.shields.io/badge/项目特色-深度定制-blue"></a>
    <a href="#-快速部署"><img alt="Quick Deploy" src="https://img.shields.io/badge/一键部署-Docker-0db7ed"></a>
    <a href="#-二次开发差异"><img alt="Customization" src="https://img.shields.io/badge/二次开发-已适配-orange"></a>
    <a href="./LICENSE"><img height="21" src="https://img.shields.io/badge/License-Apache--2.0-ffffff?labelColor=d4eaf7&color=2e6cc4" alt="license"></a>
</p>

---

## 为什么做这个项目？

RAGFlow 是一款优秀的开源 RAG 引擎，但在实际**企业落地**过程中，我们遇到了以下痛点：

| 痛点 | 原版情况 | 本项目优化 |
|------|---------|-----------|
| **资源门槛高** | 官方最低要求 4核16G | 优化至 **2核2G 可运行** |
| **国内部署难** | Docker Hub / HuggingFace 被墙 | 提供完整的**国内镜像源方案** |
| **服务臃肿** | 默认启动全部组件（含非必需服务） | **按需裁剪**，关闭 Admin/Task Executor/Data Sync |
| **文档分散** | 部署踩坑经验散落在各处 | 提供一份**端到端部署指南**含踩坑记录 |

> 本项目基于 [RAGFlow v0.25.6](https://github.com/infiniflow/ragflow/releases/tag/v0.25.6) 进行二次开发与部署优化，保留原版核心能力的同时，聚焦于**降低部署门槛**和**提升企业适配性**。

---

## 项目特色

### 1. 低配服务器友好

针对资源受限场景（如开发测试、小型团队），进行了系统性优化：

```
官方推荐:    4 核 CPU + 16 GB RAM
本项目优化:  2 核 CPU + 2  GB RAM (可运行)
```

优化手段：
- 文档引擎切换为 **Infinity**（替代吃内存的 Elasticsearch）
- 关闭非必需后台服务（Admin Server / Task Executor / Data Sync）
- 降低批处理参数（`DOC_BULK_SIZE=1`, `EMBEDDING_BATCH_SIZE=1`）
- 添加 Swap 扩展虚拟内存
- 单容器内存限制降至 **512MB**

### 2. 国内网络开箱即用

提供经过验证的**国内镜像加速方案**，解决以下问题：

- Docker Hub 拉取超时 → 使用 DaoCloud / 华为云镜像源
- HuggingFace 模型下载失败 → 配置 HF_ENDPOINT 镜像
- pip / npm 安装慢 → 预配置国内源

详见 [部署总结文档](./Ragflow部署总结.md)。

### 3. 端到端部署文档

一份文档搞定从裸机到上线：

```bash
# 6 步完成部署（详见 Ragflow部署总结.md）
第1步: 安装 Docker + 配置加速器
第2步: 克隆项目 + 切换版本
第3步: 写配置文件
第4步: 修改 compose 文件（关闭非必需服务）
第5步: 拉取镜像（逐个执行，避免限流）
第6步: 系统调优 + 启动
```

同时记录了 **10 个真实踩坑经验**及解决方案。

### 4. 企业级定制基础

在原版基础上预留了企业定制入口：

- **自定义 Skill 系统**：支持扩展领域分析能力（如内置的供应链投资分析框架）
- **多租户架构**：保留原版的 Team / Tenant 体系
- **可插拔 LLM**：支持接入各类私有化大模型
- **数据安全**：支持本地部署，数据不出内网

---

## 系统架构

```
┌─────────────────────────────────────────────┐
│              Nginx (:80)                     │
│         (前端反向代理 + 静态资源)              │
└──────────────┬──────────────────────────────┘
               │
┌──────────────▼──────────────────────────────┐
│        ragflow_server.py (:9380)             │
│         (Python 后端 API 服务)                │
│   ┌─────────────────────────────────┐       │
│   │  自定义 Skill (可扩展)           │       │
│   │  - serenity-chokepoint 分析      │       │
│   │  - ... (待扩展)                  │       │
│   └─────────────────────────────────┘       │
├─────────────┬────────┬────────┬─────────────┤
│   MySQL     │ Redis  │ MinIO  │  Infinity   │
│   (:3306)   │(:6379) │(:9000) │ (:23820)    │
│  结构数据    │ 缓存   │ 文件存储│ 向量+全文检索│
└─────────────┴────────┴────────┴─────────────┘
```

> 相比原版，本项目的架构变化：
> - 用 **Infinity** 替代 Elasticsearch 作为文档引擎（省内存）
> - 移除了 **Elasticsearch** 依赖
> - 默认关闭 **Admin Server / Task Executor / Data Sync**

---

## 二次开发差异说明

### 与上游 RAGFlow 的对比

| 维度 | 上游 RAGFlow | 本项目 |
|------|-------------|--------|
| **定位** | 通用开源 RAG 引擎 | 企业级知识库（聚焦易部署、低资源） |
| **文档引擎** | Elasticsearch（默认）/ Infinity | **Infinity（默认）** |
| **最低配置** | 4C16G | **2C2G** |
| **默认服务** | 全部启动 | 仅启动核心服务（按需开启） |
| **镜像源** | Docker Hub / HuggingFace | 国内镜像源（预配置） |
| **文档** | 英文为主，分散在各处 | 中文优先，含完整部署指南 |
| **Skill** | Agent 基础组件 | 预置垂直领域 Skill 框架 |
| **代码改动** | - | compose 配置优化、参数调优 |

### 代码改动范围

本项目对源码的**侵入性改动极小**，主要通过配置层面实现优化：

```
docker/
├── .env                          # 新增：低配优化参数
├── docker-compose.yml            # 微调：注释掉可选启动参数
├── docker-compose.override.yml   # 新增：覆盖命令和资源限制
└── nginx/
    └── nginx.conf                # 保持不变

SKILL.md                          # 新增：自定义 Skill 定义
Ragflow部署总结.md                 # 新增：完整部署文档
README.md                         # 重写：项目定位说明
```

> 核心业务代码（`api/`、`rag/`、`deepdoc/`、`web/` 等）**未做任何修改**，确保可以无缝跟随上游版本升级。

---

## 快速部署

### 前提条件

| 项目 | 最低要求 | 推荐配置 |
|------|---------|---------|
| CPU | 2 核 | 4 核+ |
| 内存 | 2 GB | 8 GB+ |
| 硬盘 | 50 GB | 100 GB+ |
| 系统 | Ubuntu 22.04 / CentOS 7+ | Ubuntu 22.04 LTS |
| Docker | >= 24.0.0 | 最新稳定版 |

### 一键部署

```bash
# 1. 克隆项目
git clone https://github.com/<your-org>/ragflow.git
cd ragflow/docker

# 2. 配置环境变量（修改 .env 中的密码和 IP）
cp .env.example .env
# 编辑 .env，填入你的配置

# 3. 启动服务
sudo sysctl -w vm.max_map_count=262144
docker compose up -d

# 4. 等待约 60 秒后验证
docker logs docker-ragflow-cpu-1 --tail=10
```

> 浏览器访问 `http://<你的服务器IP>` 即可使用。

### 详细部署指南

包含完整的 6 步部署流程、10 个踩坑记录、各镜像可用源地址、低配调优参数表等：

👉 查看 [**Ragflow部署总结.md**](./Ragflow部署总结.md)

---

## 功能特性（继承自 RAGFlow）

### 深度文档理解
- 基于 OCR 和布局分析的智能文档解析
- 支持 PDF、Word、PPT、Excel、图片、扫描件等多种格式
- 可视化分块过程，支持人工干预调整

### 高质量检索
- 基于模板的智能文本切片（可控、可解释）
- 多路召回 + 融合重排序
- 有据可查的引用溯源，降低幻觉

### 异构数据源兼容
- 文件上传：Word / PPT / Excel / TXT / 图片 / PDF
- 在线同步：Notion / Confluence / Discord / Google Drive / S3 / RSS
- 结构化数据：数据库 / API

### Agent 工作流
- 可编排的 Agentic 工作流
- MCP (Model Context Protocol) 协议支持
- 代码执行沙箱（需 gVisor）
- AI 记忆功能

### 多模型支持
- LLM：OpenAI / DeepSeek / 通义千问 / Kimi / Ollama / vLLM 等 50+ 模型
- Embedding：主流向量化模型均可配置
- 跨语言查询能力

---

## 目录结构

```
ragflow/
├── api/                # 后端 API 服务（Flask/Quart）
│   ├── apps/           # 业务模块（知识库、对话、用户等）
│   └── db/             # 数据库模型与服务
├── rag/                # 核心 RAG 逻辑
│   └── llm/            # LLM / Embedding / Rerank 抽象层
├── deepdoc/            # 文档解析与 OCR
├── agent/              # Agent 组件与工具
│   ├── component/      # 工作流组件
│   └── tools/          # 外部工具集成
├── web/                # 前端应用（React + TypeScript + UmiJS）
├── docker/             # Docker 部署配置
│   ├── docker-compose.yml
│   ├── docker-compose.override.yml   # 本项目新增：资源限制
│   └── .env                        # 本项目新增：低配参数
├── conf/               # 模型配置与系统设置
├── sdk/                # Python SDK
├── SKILL.md            # 自定义 Skill 定义（本项目新增）
├── Ragflow部署总结.md   # 完整部署文档（本项目新增）
└── README.md           # 本文件
```

---

## 开发指南

### 从源码启动（开发模式）

```bash
# 1. 安装依赖管理工具
pipx install uv pre-commit

# 2. 克隆并安装 Python 依赖
git clone https://github.com/<your-org>/ragflow.git
cd ragflow/
uv sync --python 3.13 --all-extras
uv run python3 download_deps.py
pre-commit install

# 3. 启动依赖服务（MySQL / Redis / MinIO / Infinity）
docker compose -f docker/docker-compose-base.yml up -d

# 4. 配置 hosts
echo "127.0.0.1 es01 infinity mysql minio redis sandbox-executor-manager" | sudo tee -a /etc/hosts

# 5. 设置 HuggingFace 镜像（如需要）
export HF_ENDPOINT=https://hf-mirror.com

# 6. 启动后端
source .venv/bin/activate
export PYTHONPATH=$(pwd)
bash docker/launch_backend_service.sh

# 7. 启动前端（另开终端）
cd web && npm install && npm run dev
```

### 代码规范

```bash
# Python 代码检查与格式化
ruff check
ruff format

# 前端代码检查
cd web && npm run lint

# Pre-commit 全量检查
pre-commit run --all-files
```

### 运行测试

```bash
# 后端测试
uv run pytest

# 前端测试
cd web && npm run test
```

---

## 常用运维命令

| 操作 | 命令 |
|------|------|
| 查看日志 | `cd docker && docker compose logs -f docker-ragflow-cpu-1` |
| 重启服务 | `cd docker && docker compose restart` |
| 停止服务 | `cd docker && docker compose down` |
| 查看状态 | `cd docker && docker compose ps` |
| 查看内存 | `free -h` |
| 容器资源 | `docker stats --no-stream` |

---

## 技术栈

| 层级 | 技术 |
|------|------|
| **后端** | Python 3.10+ / Flask / Quart |
| **前端** | TypeScript / React / UmiJS / Ant Design |
| **向量数据库** | Infinity（默认）/ Elasticsearch（可选） |
| **关系数据库** | MySQL 8.0 |
| **缓存** | Redis / Valkey |
| **对象存储** | MinIO |
| **容器化** | Docker / Docker Compose |
| **进程管理** | Gunicorn / Supervisor |

---

## 路线图

- [ ] 支持更多国产大模型（智谱 GLM-5 / 百川 / 月之暗面等）
- [ ] 进一步降低资源占用（目标 1C1G 可运行）
- [ ] 提供 Helm Chart 支持 Kubernetes 部署
- [ ] 增加更多预置 Skill 模板（行业知识库模板）
- [ ] 支持增量备份与恢复
- [ ] 提供迁移工具（从其他知识库平台迁移）

---

## 参考资源

- **上游项目**: [infiniflow/ragflow](https://github.com/infiniflow/ragflow)
- **官方文档**: https://ragflow.io/docs/dev/
- **在线体验**: https://cloud.ragflow.io
- **社区讨论**: [GitHub Discussions](https://github.com/orgs/infiniflow/discussions)
- **部署指南**: [Ragflow部署总结.md](./Ragflow部署总结.md)（含 10 个踩坑记录 + 低配优化方案）

---

## 致谢

本项目基于 [RAGFlow](https://github.com/infiniflow/ragflow)（Apache 2.0 开源协议）进行二次开发。感谢 infiniflow 团队提供的优秀基础框架。

---

## 开源协议

[Apache License 2.0](./LICENSE)

---

<p align="center">
<b>如有问题或建议，欢迎提 Issue 或 PR</b><br>
基于 RAGFlow v0.25.6 二次开发 | 最后更新: 2026-06
</p>
