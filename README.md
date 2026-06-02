# 护理班次交接协同台

面向护理站班次缺口与交接事项运营的端到端业务流程管理系统。

## 项目概述

本系统服务于护理站长、排班协调员、夜班负责人，围绕班次模板、护理人员、交接事项、床旁任务、缺口申请完成识别班次缺口、分配交接事项、调整夜班人手等核心运营工作。

### 核心功能模块

1. **业务入口页** - 围绕"识别班次缺口"处理班次模板
2. **班次模板管理** - 创建与编辑班次配置
3. **护理人员管理** - 围绕"分配交接事项"处理护理人员
4. **交接事项流转队列** - 围绕"调整夜班人手"处理交接事项
5. **床旁任务管理** - 围绕"统计加班负荷"处理床旁任务
6. **缺口申请管理** - 异常复核与历史记录
7. **加班记录管理** - 加班均衡度分析与处理结论
8. **统计分析页** - 床旁任务相关数据和记录
9. **配置管理页** - 夜班缺口相关数据和记录

### 核心数据实体

- **班次模板** - 编号、名称、班次类型、需求人数、时间范围、状态
- **护理人员** - 工号、姓名、科室、职务、夜班配额、当前状态
- **交接事项** - 标题、描述、负责人、风险等级、截止时间、状态
- **床旁任务** - 标题、床位号、患者姓名、时间窗口、状态
- **缺口申请** - 名称、关联班次、备注、状态
- **加班记录** - 护士、加班小时、夜班次数、风险等级
- **风险提醒** - 名称、关联批次、提醒类型、消息、状态

### 领域业务规则

1. **关键岗位覆盖规则** - 每个班次必须至少一人覆盖，缺口自动进入协调队列
2. **夜班连续限制** - 连续夜班超过规则阈值时不得继续分配，除非手动标记临时支援
3. **交接事项排序** - 按风险等级、截止时间和负责班次计算排序
4. **加班均衡度计算** - 根据近30天加班小时和夜班次数综合计算

## 技术栈

### 前端
- React 18 + TypeScript
- Vite 构建工具
- Tailwind CSS 样式
- React Router 路由
- React Query 数据请求
- Zustand 状态管理
- Recharts 图表库
- Lucide React 图标

### 后端
- Node.js + Fastify
- TypeScript
- PostgreSQL 数据库
- Drizzle ORM
- Zod 数据验证

## 安装与启动

### 1. 启动数据库

等待 PostgreSQL 启动完成（约 10-20 秒）。

### 2. 安装后端依赖

```bash
cd backend
npm install
```

### 3. 初始化数据库和种子数据

```bash
npm run db:migrate
npm run db:seed
```

### 4. 启动后端服务

```bash
npm run dev
```

后端服务运行在 http://localhost:3001

### 5. 安装前端依赖

```bash
cd ../frontend
npm install
```

### 6. 启动前端开发服务器

```bash
npm run dev
```

前端服务运行在 http://localhost:5173

## API 接口

### 班次模板 `/api/shift-templates`
- `GET /` - 列表
- `GET /:id` - 详情
- `POST /` - 创建
- `PUT /:id` - 更新
- `POST /:id/transition` - 状态流转
- `DELETE /:id` - 删除

### 护理人员 `/api/nurses`
- `GET /` - 列表
- `GET /:id` - 详情
- `POST /` - 创建
- `PUT /:id` - 更新
- `POST /batch-import` - 批量导入
- `POST /:id/review` - 复核

### 交接事项 `/api/handover-items`
- `GET /` - 查询（支持筛选）
- `GET /:id` - 详情
- `POST /` - 创建
- `PUT /:id` - 更新
- `POST /:id/confirm` - 确认

### 床旁任务 `/api/bedside-tasks`
- `GET /` - 查询
- `GET /aggregate/exceptions` - 异常聚合
- `POST /` - 创建
- `PUT /:id` - 更新

### 缺口申请 `/api/gap-requests`
- `GET /` - 列表
- `GET /history` - 历史记录
- `POST /` - 创建
- `PUT /:id` - 更新

### 加班记录 `/api/overtime-records`
- `GET /` - 列表
- `POST /` - 创建
- `POST /:id/conclusion` - 处理结论

### 风险提醒 `/api/risk-alerts`
- `GET /` - 列表
- `POST /` - 创建
- `POST /:id/resolve` - 解决

### 领域计算 `/api/calculate`
- `GET /shift-coverage` - 班次覆盖率计算
- `GET /handover-punctuality` - 交接准时率计算
- `GET /overtime-balance` - 加班均衡度计算

### 统计汇总 `/api/statistics`
- `GET /dashboard` - 仪表盘统计
- `GET /trends` - 趋势数据

### 导出 `/api/export`
- `GET /json` - 导出 JSON
- `GET /csv/:entity` - 导出 CSV

### 审计日志 `/api/audit-logs`
- `GET /` - 列表
- `GET /:entityType/:entityId` - 按实体查询

### 种子数据 `/api/seed`
- `POST /reset` - 重置数据

## 测试

### 后端测试

```bash
cd backend
npm run test
```

### 前端测试

```bash
cd frontend
npm run test
```

## 重置种子数据

```bash
cd backend
npm run db:reset
```

或通过 API：

```bash
curl -X POST http://localhost:3001/api/seed/reset
```

## 开发说明

- 前端通过 Vite 代理连接后端 API
- 后端使用 Drizzle ORM 操作 PostgreSQL
- 所有 API 返回 JSON 格式
- 前端使用 React Query 管理数据请求和缓存
- 状态流转通过专门的 transition/conclusion 接口处理
