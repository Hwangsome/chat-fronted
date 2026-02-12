# v0-we-chat-chat-system

类似微信的即时通讯聊天系统，基于 Next.js 16 + React 19 构建的前端应用。

## 功能特性

- 🔐 登录 / 注册
- 💬 单聊、群聊
- 👤 联系人管理（新增、查询、改权限、删除）
- 👥 创建群组、添加/移除成员
- 📎 消息气泡、头像、在线状态
- 🌙 深色 / 浅色主题

## 环境要求

- **Node.js** >= 18
- **pnpm** >= 8（推荐）或 npm / yarn

## 快速启动

### 1. 安装依赖

```bash
pnpm install
```

### 2. 启动开发服务器

```bash
pnpm dev
```

开发服务器默认在 [http://localhost:3000](http://localhost:3000) 运行。

### 3. 访问应用

在浏览器中打开 http://localhost:3000。

## 认证模式

默认使用 `clinic_agent` 后端（`/api/tinode/auth/register` + `/api/tinode/auth/login`）处理注册/登录。

如需切回 Demo 模式（无需后端）：

- 设置 `NEXT_PUBLIC_USE_DEMO_AUTH=true`
- 可用账号：`demo / demo123`、`alice / alice123`

## 可用脚本

| 命令 | 说明 |
|------|------|
| `pnpm dev` | 启动开发服务器（含 Turbo） |
| `pnpm build` | 构建生产版本 |
| `pnpm start` | 启动生产服务器 |
| `pnpm lint` | 运行 ESLint 检查 |

## 环境变量（可选）

如需对接 `clinic_agent` 后端，建议配置：

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| `NEXT_PUBLIC_API_BASE_URL` | 前端请求基地址 | `/api` |
| `CLINIC_AGENT_PROXY_TARGET` | Next.js 代理目标地址 | `http://127.0.0.1:8080` |
| `NEXT_PUBLIC_USE_DEMO_AUTH` | 是否启用 Demo 登录注册 | `false` |

示例：创建 `.env.local`：

```
NEXT_PUBLIC_API_BASE_URL=/api
CLINIC_AGENT_PROXY_TARGET=http://127.0.0.1:8080
NEXT_PUBLIC_USE_DEMO_AUTH=false
```

### Tinode WebSocket 配置（可选）

如需启用 Tinode 实时收发，在 `.env.local` 里增加：

```
NEXT_PUBLIC_TINODE_HOST=127.0.0.1:6060
NEXT_PUBLIC_TINODE_API_KEY=your_api_key
NEXT_PUBLIC_TINODE_TOPIC=grpGeneral
NEXT_PUBLIC_TINODE_SECURE=false
```

说明：

- `NEXT_PUBLIC_TINODE_API_KEY` 为空时，应用保持 mock 聊天模式。
- 登录后会按 docs 中流程执行 `hi -> login -> sub(me) -> sub(topic)`。
- 若配置的 `NEXT_PUBLIC_TINODE_TOPIC` 无法订阅，会回退尝试 `sub("new")` 创建新会话。
- 断线后会使用指数退避自动重连，并恢复 `me` 与历史 topic 订阅。

## 技术栈

- **框架**：Next.js 16
- **UI**：React 19、Tailwind CSS、Radix UI、shadcn/ui
- **包管理**：pnpm

## 项目结构

```
├── app/              # Next.js App Router 页面
├── components/       # React 组件
│   ├── auth/         # 认证相关（登录、注册、AuthProvider）
│   ├── chat/         # 聊天 UI（会话列表、消息、群组等）
│   └── ui/           # 通用 UI 组件
├── lib/              # 工具与 API
│   ├── auth-api.ts   # 认证 API
│   └── chat-data.ts  # 聊天模拟数据
└── public/           # 静态资源
```

## License

Private
