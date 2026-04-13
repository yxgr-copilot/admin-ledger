# admin-ledger 功能需求文档

> 记账应用管理后台 — 功能规划与确认
> 创建时间: 2026-04-13

---

## 一、认证模块

### 1.1 管理员登录
- 说明: 管理后台独立于用户端的登录体系
- 输入: 用户名 + 密码
- 输出: JWT Token
- 状态: **✅ 确认需要**

### 1.2 管理员登出
- 说明: 清除本地Token
- 状态: **✅ 确认需要**

### 1.3 权限等级
- 说明: RBAC 权限系统，详见下方权限设计章节
- 状态: **✅ 确认采用方案三（细粒度权限+预设/自定义角色）**

---

## 二、数据大盘（Dashboard）✅ 已确认

### 2.1 概览数据卡片
- 总用户数 / 今日新增用户数
- 总记录数 / 今日新增记录数
- 总收入 / 总支出 / 总结余
- 总设备数 / 已登录设备数 / 未登录设备数
- 状态: **✅ 已确认**

### 2.2 趋势图表
- 近7天/30天用户注册趋势（折线图）
- 近7天/30天记录数量趋势（折线图）
- 月度收支趋势（柱状图）
- 时间筛选: 默认全部时间，支持自定义范围
- 状态: **✅ 已确认**

### 2.3 分类占比
- 全局支出分类占比（饼图）
- 全局收入分类占比（饼图）
- 状态: **✅ 已确认**

### 2.4 设备统计
- 设备平台分布: iOS / Android / 其他（环形图或柱状图）
- 点击下钻: 显示具体设备型号列表及数量
- 时间筛选: 默认全部时间，支持近7天/30天/自定义
- 状态: **✅ 已确认**

### 2.5 设备信息采集（后端+客户端配合）

设备表设计:
```sql
CREATE TABLE device (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    uuid            CHAR(36) UNIQUE NOT NULL,  -- 设备唯一标识
    user_id         BIGINT NULL,               -- 关联用户ID
    platform        VARCHAR(20),               -- ios/android/other
    device_model    VARCHAR(100),              -- 设备型号
    os_version      VARCHAR(20),               -- 系统版本
    app_version     VARCHAR(20),               -- App版本
    last_active_at  DATETIME,                  -- 最后活跃时间
    status          TINYINT DEFAULT 1,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

设备信息采集时机:
1. App启动 → `POST /device/init` 创建或更新设备记录（客户端开发）
2. 用户登录/注册 → 登录接口自动关联 device.user_id（无需客户端额外操作）
3. 心跳上报 → `POST /device/heartbeat` 更新活跃时间（后端接口先行，客户端暂不开发）

状态:
- 设备表和接口: **✅ 后端先行开发**
- 客户端 device/init: **✅ 确认开发**
- 客户端 heartbeat: **⏳ 暂不开发**

---

## 三、用户管理（含用户端改动）✅ 已确认

### 3.1 用户端注册/登录扩展

新增手机号注册和登录支持，与邮箱并行:

注册方式:
| 方式 | 必填字段 |
|------|---------|
| 邮箱注册 | 邮箱 + 密码 + 用户名 |
| 手机号注册 | 手机号 + 验证码 + 密码 + 用户名 |

登录方式:
| 方式 | 说明 |
|------|------|
| 邮箱 + 密码 | 现有方式 |
| 手机号 + 密码 | 手机号注册的用户 |
| 手机号 + 验证码 | 用户自主选择，开发阶段验证码固定 123456 |

绑定关系:
- 用户可同时拥有邮箱和手机号
- 注册时二选一，后续可绑定另一个
- 邮箱和手机号均可作为登录凭证

状态: **✅ 已确认**

### 3.2 用户列表（管理后台）
- 分页展示所有用户
- 支持搜索（用户名/邮箱/手机号/UUID）
- 列显示: 用户名、邮箱、手机号、VIP等级、设备OS、注册时间、状态
- 状态: **✅ 已确认**

### 3.3 用户详情（管理后台）
- 查看用户基本信息（含邮箱、手机号）
- 查看用户的记账记录列表
- 查看用户的预算设置
- 查看用户的设备列表
- 状态: **✅ 已确认**

### 3.4 用户操作（管理后台）
- 禁用/启用用户
- 删除用户（及其所有数据）
- 状态: **✅ 已确认**

### 3.5 后端新增接口（用户端）
- `POST /user/register/phone` — 手机号注册
- `POST /user/login/phone` — 手机号+密码登录
- `POST /user/login/sms` — 手机号+验证码登录
- `POST /user/sms/send` — 发送验证码（开发阶段返回固定值）
- `POST /user/bind/phone` — 绑定手机号（需登录）
- `POST /user/bind/email` — 绑定邮箱（需登录）

---

## 四、记录管理 ✅ 已确认

### 4.1 记录列表
- 分页展示所有用户的记账记录
- 支持筛选: 用户、类型（收入/支出）、分类、日期范围
- 支持搜索: 标题关键词
- 显示: 用户、标题、金额、类型、分类、日期
- 状态: **✅ 已确认**

### 4.2 记录操作
- 查看记录详情
- 删除记录
- 状态: **✅ 已确认**

---

## 五、分类管理 ✅ 已确认

### 5.1 分类列表
- 展示所有预设分类（不包含用户自定义分类，自定义分类在用户详情中查看）
- 按收入/支出分组
- 显示: 名称、图标、排序、状态
- 状态: **✅ 已确认**

### 5.2 分类操作
- 新增预设分类
- 编辑分类（名称、图标、排序）
- 禁用/启用分类
- 删除分类
- 状态: **✅ 已确认**

---

## 六、RBAC 权限系统 ✅ 已确认

### 6.1 权限粒度
每个模块分 4 个操作级别: 查看/创建/编辑/删除

完整权限列表:

| 模块 | 权限标识 | 说明 |
|------|---------|------|
| 数据大盘 | dashboard:view | 查看大盘数据 |
| 用户管理 | user:view / create / edit / delete | 用户CRUD |
| 记录管理 | record:view / delete | 记录查看和删除 |
| 分类管理 | category:view / create / edit / delete | 分类CRUD |
| 管理员管理 | admin:view / create / edit / delete | 管理员CRUD |
| 角色管理 | role:view / create / edit / delete | 角色CRUD |
| 操作日志 | log:view | 查看操作日志 |

### 6.2 预设角色（5个，初始化SQL导入）

| 角色 | 标识 | 适用场景 | 权限 |
|------|------|---------|------|
| 超级管理员 | super_admin | 项目拥有者 | 全部权限，不可被删除 |
| 管理员 | admin | 日常管理者 | 大盘+用户+记录+分类+日志 |
| 运营 | operator | 内容和数据运营 | 大盘+记录查看+分类管理+日志 |
| 客服 | support | 处理用户问题 | 大盘+用户查看+记录查看 |
| 只读 | viewer | 数据分析、汇报 | 所有模块的 view 权限 |

### 6.3 自定义角色
- 超级管理员可创建自定义角色
- 从权限列表中勾选需要的权限
- 可编辑/禁用/删除自定义角色

### 6.4 角色分配规则
- 一个管理员可以拥有多个角色
- 权限取所有角色的并集
- 预设角色初始化后仅超级管理员可修改
- 预设角色不可删除，但可以禁用

### 6.5 数据库设计

```sql
-- 管理员表（与用户表完全独立）
CREATE TABLE admin (
    id, username, password_hash, status, created_at, updated_at
);

-- 权限表
CREATE TABLE permission (
    id, name, code, module, description, status
);

-- 角色表
CREATE TABLE role (
    id, name, code, description, is_preset, status, created_at, updated_at
);

-- 角色-权限关联表
CREATE TABLE role_permission (
    role_id, permission_id
);

-- 管理员-角色关联表
CREATE TABLE admin_role (
    admin_id, role_id
);
```

---

## 七、进阶功能（后续版本）

### 7.1 操作日志
- 记录管理员的操作行为
- 状态: **暂不需要**

### 7.2 VIP管理
- 查看VIP用户列表
- 手动开通/续费VIP
- 状态: **暂不需要**

### 7.3 数据导出
- 导出用户列表为CSV
- 导出记录数据为CSV
- 状态: **暂不需要**

### 7.4 系统设置
- 全局配置管理
- 状态: **暂不需要**

---

## 后端扩展需求

管理后台需要后端新增以下API：

### 管理员相关
- `POST /admin/login` — 管理员登录
- `POST /admin/logout` — 管理员登出
- `GET /admin/profile` — 获取当前管理员信息

### 数据大盘
- `GET /admin/dashboard` — 概览数据（用户数/记录数/收支/设备数）
- `GET /admin/dashboard/trend` — 趋势数据（用户/记录/收支）
- `GET /admin/dashboard/category` — 分类占比
- `GET /admin/dashboard/device` — 设备平台分布
- `GET /admin/dashboard/device/models` — 设备型号下钻（按平台筛选）

### 用户管理
- `GET /admin/user/list` — 用户列表（分页/搜索）
- `GET /admin/user/:id` — 用户详情
- `GET /admin/user/:id/records` — 用户记录列表
- `PUT /admin/user/:id/status` — 禁用/启用用户
- `DELETE /admin/user/:id` — 删除用户

### 记录管理
- `GET /admin/record/list` — 全局记录列表（分页/筛选）
- `DELETE /admin/record/:id` — 删除记录

### 分类管理
- `GET /admin/category/list` — 分类列表（含禁用）
- `POST /admin/category` — 新增分类
- `PUT /admin/category/:id` — 编辑分类
- `DELETE /admin/category/:id` — 删除分类

### RBAC 权限管理
- `GET /admin/permission/list` — 权限列表
- `GET /admin/role/list` — 角色列表
- `POST /admin/role` — 创建自定义角色
- `PUT /admin/role/:id` — 编辑角色（含预设角色，仅超级管理员）
- `DELETE /admin/role/:id` — 删除角色（仅自定义角色）
- `GET /admin/admin/list` — 管理员列表
- `POST /admin/admin` — 创建管理员
- `PUT /admin/admin/:id` — 编辑管理员（分配角色）
- `DELETE /admin/admin/:id` — 删除管理员

### 设备管理（客户端+管理后台共用）
- `POST /device/init` — 设备初始化（客户端调用）
- `POST /device/heartbeat` — 心跳上报（后端先行，客户端暂不调用）
