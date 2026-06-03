# RAGFlow Enterprise — 企业级部署指南

> 本文档基于 [RAGFlow v0.25.6](https://github.com/infiniflow/ragflow/releases/tag/v0.25.6) 进行二次开发与部署优化后的完整部署记录。适用于 **2核2G 低配服务器** 的国内生产环境部署。

---

## 项目概述

### 这是什么？

本项目是在 [infiniflow/ragflow](https://github.com/infiniflow/ragflow) 基础上进行的**企业级二次开发**，核心目标是：

1. **降低部署门槛** — 从官方最低 4核16G 优化至 **2核2G 可运行**
2. **适配国内网络** — 提供完整的国内镜像源方案，开箱即用
3. **裁剪非必需服务** — 按 MVP 精简架构，节省资源
4. **沉淀踩坑经验** — 10 个真实部署问题及解决方案

### 与上游版本的关键差异

| 差异点 | 上游 RAGFlow（原版） | 本项目（二次开发版） |
|--------|---------------------|---------------------|
| **定位** | 通用开源 RAG 引擎 | 企业级知识库平台（聚焦易部署） |
| **文档引擎** | Elasticsearch（默认） | **Infinity（默认）** — 省内存 |
| **最低配置** | 4C / 16G RAM | **2C / 2G RAM** |
| **后台服务** | 全部启动（6个进程） | 精简为 **1个核心进程** |
| **镜像源** | Docker Hub / HuggingFace | 国内镜像源（预配置） |
| **新增文件** | - | `SKILL.md`、`docker-compose.override.yml`、本部署文档 |

> **代码侵入性极小**：核心业务代码零修改，仅通过 `docker-compose.override.yml` 和 `.env` 配置实现优化，可无缝跟随上游升级。

---

## 一、服务器信息

| 项目     | 值                               |
| -------- | -------------------------------- |
| 云厂商   | `<YOUR_CLOUD_PROVIDER>` (如阿里云/腾讯云) |
| 系统     | Ubuntu 22.04 64位                |
| 配置     | 2核 (vCPU) 2GiB（实际可用1.6Gi） |
| 公网IP   | `<YOUR_SERVER_IP>`                      |
| 访问地址 | http://<YOUR_SERVER_IP>               |
| API地址  | http://<YOUR_SERVER_IP>:93            |

---

## 二、最终成功架构（MVP精简版）

```
┌─────────────────────────────────────────────┐
│              Nginx (:80)                     │
│         (前端反向代理 + 静态资源)              │
└──────────────┬──────────────────────────────┘
               │
┌──────────────▼──────────────────────────────┐
│        ragflow_server.py (:9380)             │
│         (唯一Python后端进程)                  │
│   ┌─────────────────────────────────┐       │
│   │  自定义 Skill 扩展层             │       │
│   │  (serenity-chokepoint 分析等)    │       │
│   └─────────────────────────────────┘       │
├─────────────┬────────┬────────┬─────────────┤
│   MySQL     │ Redis  │ MinIO  │  Infinity   │
│   (:3306)   │(:6379) │(:9000) │ (:23820)    │
│  结构数据    │ 缓存   │ 对象存储│ 向量+全文检索│
└─────────────┴────────┴────────┴─────────────┘
```

### 架构设计决策

| 决策 | 原因 |
|------|------|
| 用 Infinity 替代 ES | Elasticsearch 最少需要 2GB 内存，Infinity 仅需 ~200MB |
| 关闭 Admin Server | 后台管理功能在低配场景非必需，省 ~225MB |
| 关闭 Task Executor | 异步任务队列在 MVP 阶段可暂缓，省 ~225MB |
| 关闭 Data Sync | 外部数据同步功能按需开启，省 ~225MB |
| 添加 4GB Swap | 物理内存不足时的安全缓冲，防止 OOM Kill |
| 容器限制 512MB | 单容器硬上限，防止单进程吃满系统资源 |

### 已关闭的服务说明

| 服务 | 功能 | 内存占用 | 重新开启方法 |
|------|------|---------|-------------|
| Admin Server | 后台管理界面 | ~225MB | 取消 `--enable-adminserver` 注释 |
| Task Executor | 异步文档解析队列 | ~225MB | 取消 `--disable-taskexecutor` |
| Data Sync | 外部数据源同步 | ~225MB | 取消 `--disable-datasync` |

> 升级到 4C16G 以上配置后，建议重新开启这些服务以获得完整功能。

---

## 三、完整部署命令（可直接复用）

#### 第1步 — 安装Docker + 配置专属加速器

```bash
sudo apt-get update -qq && sudo apt-get install -y -qq ca-certificates curl gnupg lsb-release && sudo install -m 0755 -d /etc/apt/keyrings && curl -fsSL https://mirrors.aliyun.com/docker-ce/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg && sudo chmod a+r /etc/apt/keyrings/docker.gpg && echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://mirrors.aliyun.com/docker-ce/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null && sudo apt-get update -qq && sudo apt-get install -y -qq docker-ce docker-ce-cli containerd.io docker-compose-plugin && echo '{"registry-mirrors":["<YOUR_MIRROR_URL>"]}' | sudo tee /etc/docker/daemon.json > /dev/null && sudo systemctl daemon-reload && sudo systemctl restart docker && echo "=== Docker安装完成 ==="
```

#### 第2步 — 克隆项目 + 切换版本

```bash
rm -rf ~/ragflow 2>/dev/null; git clone https://github.com/infiniflow/ragflow.git ~/ragflow --depth 1 && cd ~/ragflow && git checkout v0.25.6 && cd docker && echo "=== 克隆完成 ==="
```

> GitHub慢用：`git clone https://gitee.com/mirrors/ragflow.git ~/ragflow --depth 1`

#### 第3步 — 写配置文件

```bash
cd ~/ragflow/docker && printf 'DOC_ENGINE=infinity\nDEVICE=cpu\nCOMPOSE_PROFILES=infinity,cpu\nMEM_LIMIT=536870512\nSVR_WEB_HTTP_PORT=80\nSVR_HTTP_PORT=9380\nADMIN_SVR_HTTP_PORT=9381\nAPI_PROXY_SCHEME=python\nRAGFLOW_IMAGE=infiniflow/ragflow:v0.25.6\nSTACK_VERSION=8.11.3\nMYSQL_PASSWORD=<YOUR_MYSQL_PASSWORD>\nMYSQL_HOST=mysql\nMYSQL_DBNAME=rag_flow\nMINIO_HOST=minio\nMINIO_USER=rag_flow\nMINIO_PASSWORD=<YOUR_MINIO_PASSWORD>\nREDIS_HOST=redis\nREDIS_PASSWORD=<YOUR_REDIS_PASSWORD>\nINFINITY_HOST=infinity\nTZ=Asia/Shanghai\nDOC_BULK_SIZE=1\nEMBEDDING_BATCH_SIZE=1\nTHREAD_POOL_MAX_WORKERS=2\nREGISTER_ENABLED=1\n' > .env && echo "=== 配置完成 ==="
```

#### 第4步 — 修改compose文件（关闭非必需服务）

```bash
cd ~/ragflow/docker && sed -i 's/      - --init-model-provider-tables/      # - --init-model-provider-tables/' docker-compose.yml && sed -i 's/      - --enable-adminserver/      # - --enable-adminserver/' docker-compose.yml && cat > docker-compose.override.yml << 'OEOF'
services:
  ragflow-cpu:
    command:
      - "--disable-taskexecutor"
      - "--disable-datasync"
    mem_limit: 512m
OEOF
echo "=== compose修改完成 ==="
```

#### 第5步 — 拉取镜像（逐个执行）

> **重要**：必须逐个拉取！同时拉取会触发各镜像源的限流机制。

```bash
docker pull swr.cn-north-4.myhuaweicloud.com/infiniflow/ragflow:v0.25.6 && docker tag swr.cn-north-4.myhuaweicloud.com/infiniflow/ragflow:v0.25.6 infiniflow/ragflow:v0.25.6 && echo "=== ragflow done ==="
```

```bash
docker pull docker.m.daocloud.io/library/mysql:8.0.39 && docker tag docker.m.daocloud.io/library/mysql:8.0.39 mysql:8.0.39 && echo "=== mysql done ==="
```

```bash
docker pull docker.m.daocloud.io/pgsty/minio:RELEASE.2026-03-25T00-00-00Z && echo "=== minio done ==="
```

```bash
docker pull docker.m.daocloud.io/valkey/valkey:8 && docker tag docker.m.daocloud.io/valkey/valkey:8 valkey/valkey:8 && echo "=== redis done ==="
```

```bash
docker pull docker.m.daocloud.io/infiniflow/infinity:v0.7.0 && docker tag docker.m.daocloud.io/infiniflow/infinity:v0.7.0 infiniflow/infinity:v0.7.0 && echo "=== infinity done ==="
```

#### 第6步 — 系统调优 + 启动

```bash
sudo sysctl -w vm.max_map_count=262144 && sudo fallocate -l 4G /swapfile2 2>/dev/null; sudo chmod 600 /swapfile2 2>/dev/null; sudo mkswap /swapfile2 2>/dev/null; sudo swapon /swapfile2 2>/dev/null; cd ~/ragflow/docker && docker compose up -d && sleep 60 && docker logs docker-ragflow-cpu-1 --tail=5 && echo "=== 部署完成，访问 http://<YOUR_SERVER_IP> ==="
```

---

## 四、踩坑记录（共10个）

| #    | 坑                         | 原因                                           | 解决                         |
| ---- | -------------------------- | ---------------------------------------------- | ---------------------------- |
| 1    | **SSH断连**                | `docker system prune -af --volumes` 太重       | 删掉该命令，只stop           |
| 2    | **heredoc写入不执行**      | 粘贴时被shell误解析                            | 改用 `printf`                |
| 3    | **too many requests**      | 5个镜像同时拉触发限流                          | 逐个拉取，间隔sleep          |
| 4    | **Docker Hub超时**         | 被墙/加速器没生效                              | 用DaoCloud完整地址           |
| 5    | **阿里云library拒绝**      | 需要docker login                               | 换DaoCloud公共站             |
| 6    | **腾讯云ccr拒绝**          | 需要认证                                       | 同上                         |
| 7    | **华为云SWR拒绝**          | 需要登录                                       | 同上                         |
| 8    | **mysql_migration.py报错** | `--init-model-provider-tables`调用不存在的文件 | 注释掉该参数                 |
| 9    | **502 Bad Gateway**        | 内存不足(1.6G)，进程崩溃                       | 关闭非必需服务+加Swap+降参数 |
| 10   | **容器名不对**             | 实际是`docker-ragflow-cpu-1`不是`ragflow-cpu`  | 用`docker ps`确认            |

---

## 五、各镜像最终可用源

| 镜像         | 可用源                                          | 大小   |
| ------------ | ----------------------------------------------- | ------ |
| RAGFlow      | 华为云 `swr.cn-north-4.myhuaweicloud.com/...`   | ~8.5GB |
| MySQL        | DaoCloud `docker.m.daocloud.io/library/...`     | ~573MB |
| MinIO        | DaoCloud `docker.m.daocloud.io/pgsty/minio:...` | ~165MB |
| Redis/Valkey | DaoCloud `docker.m.daocloud.io/valkey/valkey:8` | ~111MB |
| Infinity     | DaoCloud `docker.m.daocloud.io/infiniflow/...`  | ~957MB |

---

## 六、低配优化参数（2核2G专用）

| 参数                    | 默认值        | 低配值       | 说明               |
| ----------------------- | ------------- | ------------ | ------------------ |
| DOC_ENGINE              | elasticsearch | **infinity** | ES太吃内存         |
| MEM_LIMIT               | 8GB           | **512MB**    | 单容器限制         |
| DOC_BULK_SIZE           | 4             | **1**        | 文档批处理数量     |
| EMBEDDING_BATCH_SIZE    | 16            | **1**        | 向量化批处理       |
| THREAD_POOL_MAX_WORKERS | 128           | **2**        | 线程池大小         |
| Admin Server            | 开启          | **关闭**     | 省一个进程(~225MB) |
| Task Executor           | 开启          | **关闭**     | 省一个进程(~225MB) |
| Data Sync               | 开启          | **关闭**     | 省一个进程(~225MB) |
| Swap                    | 无            | **+4G**      | 文件方式扩展       |

---

## 七、常用运维命令

| 操作         | 命令                                                         |
| ------------ | ------------------------------------------------------------ |
| 查看日志     | `cd ~/ragflow/docker && docker compose logs -f docker-ragflow-cpu-1` |
| 重启服务     | `cd ~/ragflow/docker && docker compose restart`              |
| 停止服务     | `cd ~/ragflow/docker && docker compose down`                 |
| 查看状态     | `cd ~/ragflow/docker && docker compose ps`                   |
| 查看内存     | `free -h`                                                    |
| 查看容器资源 | `docker stats --no-stream`                                   |

---

## 八、首次使用

1. 浏览器打开 **http://<YOUR_SERVER_IP>**
2. 点击注册，**第一个用户自动成为管理员**
3. 进入 Settings → Model Providers 配置 LLM API Key（如通义千问/DeepSeek）
4. 开始创建知识库和对话

---

## 九、注意事项

- **安全组**：确保入方向放行 `80`、`9380`、`9381`
- **密码安全**：生产环境请修改 `.env` 中所有默认密码
- **官方最低要求**：4核16G内存，当前2核2G属于极限压榨运行
- **功能限制**：Task Executor关闭后文档解析功能受限，升级配置后可重新开启

---

## 十、二次开发定制说明

### 本项目新增/修改的文件

```
项目根目录/
├── README.md                        # 重写：企业级定位的项目说明
├── SKILL.md                         # 新增：自定义 Skill 定义框架
├── Ragflow部署总结.md                # 新增：本文档
│
└── docker/
    ├── .env                          # 新增：低配优化参数配置
    ├── docker-compose.yml            # 微调：注释可选启动参数
    └── docker-compose.override.yml   # 新增：服务裁剪 + 资源限制
        └── 内容：
            services:
              ragflow-cpu:
                command:
                  - "--disable-taskexecutor"    # 关闭异步任务执行器
                  - "--disable-datasync"         # 关闭数据同步服务
                mem_limit: 512m                  # 容器内存上限
```

### 如何跟随上游升级

由于核心代码未做修改，升级流程非常简单：

```bash
# 1. 拉取上游最新代码
cd ~/ragflow
git fetch origin
git checkout v0.x.x   # 切换到新版本tag

# 2. 重新应用我们的定制配置（如果被覆盖）
# 通常 .env 和 docker-compose.override.yml 不受影响

# 3. 更新镜像版本号
# 编辑 docker/.env 中的 RAGFLOW_IMAGE 变量

# 4. 重新拉取镜像并重启
cd docker
docker compose down
# 执行第5步的镜像拉取命令（更新版本号）
docker compose up -d
```

### 如何恢复为官方完整版

如果后续升级到高配服务器，想恢复全部功能：

```bash
# 1. 删除 override 文件
rm docker/docker-compose.override.yml

# 2. 恢复 docker-compose.yml 中的注释行
sed -i 's/      # - --init-model-provider-tables/      - --init-model-provider-tables/' docker/docker-compose.yml
sed -i 's/      # - --enable-adminserver/      - --enable-adminserver/' docker/docker-compose.yml

# 3. 更新 .env 中的参数（移除低配优化项）
# - 删除 MEM_LIMIT 行或改为更大值
# - DOC_ENGINE 改回 elasticsearch（如需要）
# - DOC_BULK_SIZE 改回 4
# - EMBEDDING_BATCH_SIZE 改回 16
# - THREAD_POOL_MAX_WORKERS 改回 128

# 4. 重启服务
docker compose down
docker compose up -d
```
