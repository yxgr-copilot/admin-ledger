# 拾账管理后台 (admin-ledger)

基于 React 19 + Ant Design Pro 的记账应用管理后台，提供用户管理、记录管理、分类管理、管理员管理、角色管理、设备管理等功能。

## 功能特性

### 管理模块
- **数据大盘**: 概览卡片、趋势图表、分类占比、设备分布
- **用户管理**: 用户列表、用户详情、用户统计
- **记录管理**: 记账记录列表、筛选、详情查看
- **分类管理**: 收支分类管理、图标选择
- **管理员管理**: 管理员账号CRUD
- **角色管理**: RBAC角色配置、权限分配
- **设备管理**: 设备列表、设备状态监控

### 技术特点
- **React 19**: 使用最新 React 特性
- **Ant Design Pro 2.x**: 企业级UI组件库
- **TanStack Query**: 数据请求与状态管理
- **Zustand**: 轻量级状态管理
- **ECharts**: 数据可视化图表
- **React Router 7**: 客户端路由

## 项目结构

```
admin-ledger/
├── src/
│   ├── api/
│   │   └── admin.ts              # API 接口定义
│   ├── components/
│   │   └── UserDetailDrawer/     # 用户详情抽屉组件
│   ├── layouts/
│   │   └── index.tsx             # 管理后台布局
│   ├── pages/
│   │   ├── Dashboard/            # 数据大盘
│   │   ├── User/                 # 用户管理
│   │   ├── Record/               # 记录管理
│   │   ├── Category/             # 分类管理
│   │   ├── Admin/                # 管理员管理
│   │   ├── Role/                 # 角色管理
│   │   ├── Device/               # 设备管理
│   │   └── Login/                # 登录页面
│   ├── router/
│   │   └── index.tsx             # 路由配置
│   ├── store/
│   │   └── auth.ts               # 认证状态管理
│   ├── utils/
│   │   ├── date.ts               # 日期工具
│   │   └── request.ts            # 请求拦截器
│   ├── App.tsx                   # 根组件
│   └── main.tsx                  # 入口文件
├── public/                       # 静态资源
├── index.html                    # HTML 入口
├── package.json                  # 依赖配置
├── vite.config.ts               # Vite 配置
└── tsconfig.json                # TypeScript 配置
```

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 19 + TypeScript |
| UI 库 | Ant Design Pro 2.x + @ant-design/v5-patch-for-react-19 |
| 状态管理 | Zustand + TanStack Query |
| 图表 | ECharts + echarts-for-react |
| 路由 | React Router 7 |
| 构建工具 | Vite 6 |
| 包管理器 | pnpm |
| 日期处理 | dayjs |

## 快速开始

### 环境要求
- Node.js 18+
- pnpm 8+

### 安装依赖

```bash
pnpm install
```

### 开发模式

```bash
pnpm dev
```

访问 http://localhost:3000

### 构建生产版本

```bash
pnpm build
```

### 预览生产版本

```bash
pnpm preview
```

## 登录说明

测试账号：
- 用户名：`admin`
- 密码：`admin123`

## 页面功能

### 数据大盘
- **概览卡片**: 总用户、总记录、总收入、总支出
- **趋势图表**: 收入/支出趋势（支持切换7天/30天/90天）
- **分类占比**: 收入/支出分类占比饼图
- **设备分布**: 设备在线/离线状态统计

### 用户管理
- 用户列表（分页、筛选）
- 用户详情抽屉
- 用户统计信息

### 记录管理
- 记账记录列表
- 按时间、类型、分类筛选
- 记录详情查看

### 分类管理
- 收入/支出分类管理
- 分类图标选择
- 分类颜色配置

### 管理员管理
- 管理员账号列表
- 创建/编辑/删除管理员
- 设置管理员角色

### 角色管理
- 角色列表
- 权限配置
- 预设角色 + 自定义角色

### 设备管理
- 设备列表
- 设备状态监控
- 在线/离线统计

## API 接口

| 模块 | 接口前缀 | 描述 |
|------|----------|------|
| 登录 | `/admin/auth/login` | 管理员登录 |
| 大盘 | `/admin/dashboard` | 统计数据 |
| 用户 | `/admin/user` | 用户管理 |
| 记录 | `/admin/record` | 记录管理 |
| 分类 | `/admin/category` | 分类管理 |
| 管理员 | `/admin/admin` | 管理员管理 |
| 角色 | `/admin/role` | 角色管理 |
| 设备 | `/admin/device` | 设备管理 |

## 相关项目

- [ios-ledger](https://github.com/your-repo/ios-ledger) - iOS 记账应用
- [backend-ledger](https://github.com/your-repo/backend-ledger) - Go + Gin 后端服务

## 许可证

MIT License