## 1. 架构设计

```mermaid
flowchart TB
    subgraph Frontend["前端层"]
        A["React 18 + Vite"]
        B["Tailwind CSS"]
        C["React Router v6"]
        D["Recharts 图表库"]
    end
    subgraph DataLayer["数据层"]
        E["Local Storage 持久化"]
        F["Mock Data 初始数据"]
    end
    Frontend --> DataLayer
```

纯前端单页应用架构，使用 LocalStorage 进行数据持久化，无需后端服务。

## 2. 技术说明

- **前端框架**：React@18 + TypeScript
- **构建工具**：Vite
- **样式方案**：Tailwind CSS@3
- **路由方案**：React Router v6
- **图表库**：Recharts（用于温度曲线、趋势图、环形进度等）
- **图标库**：Phosphor React（线性工业风格图标）
- **初始化工具**：Vite + React + TypeScript 模板
- **后端**：无（纯前端，LocalStorage 持久化）
- **数据库**：无（LocalStorage + Mock 数据）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 生产总览看板 |
| /core-stacking/shearing | 硅钢片剪切 |
| /core-stacking/assembly | 铁芯叠装记录 |
| /coil-winding/low-voltage | 低压线圈绕制 |
| /coil-winding/high-voltage | 高压线圈绕制 |
| /body-assembly/insulation | 绝缘件套装 |
| /vacuum-drying/treatment | 器身干燥处理 |
| /final-assembly/oil-filling | 油箱密封注油 |
| /final-assembly/degasification | 真空脱气 |
| /factory-test/ratio-polarity | 变比极性测试 |
| /factory-test/no-load | 空载损耗试验 |
| /factory-test/partial-discharge | 局部放电检测 |
| /factory-test/withstand-voltage | 耐压试验 |
| /packaging-shipping/packaging | 包装记录 |
| /packaging-shipping/shipping | 发运管理 |

## 4. 数据模型

### 4.1 数据模型定义

```mermaid
erDiagram
    "ProductionOrder" ||--o{ "ProcessRecord" : contains
    "ProductionOrder" {
        string orderId PK
        string transformerModel
        number capacity
        string voltage
        string customer
        string currentStage
        string status
        datetime createdAt
    }
    "ProcessRecord" {
        string recordId PK
        string orderId FK
        string processType
        string subProcess
        string operator
        string inspector
        json params
        string result
        datetime timestamp
    }
```

### 4.2 Mock 数据定义

系统将预置3台变压器的完整生产工单数据，覆盖不同生产阶段，用于演示全流程管理能力。

## 5. 组件架构

### 5.1 布局组件

- `AppLayout`：全局布局（侧边栏 + 顶栏 + 内容区）
- `Sidebar`：可折叠侧边导航，7大模块分组，子工序展开
- `TopBar`：工单切换、用户信息、告警通知

### 5.2 通用业务组件

- `StatsCard`：统计卡片（数值 + 趋势 + 图标）
- `ProcessTimeline`：工序进度时间线
- `DataForm`：工序数据录入表单
- `DataTable`：数据表格（排序、筛选、分页）
- `QualityBadge`：质检结果标签（合格/不合格/待检）
- `GaugeChart`：仪表盘图表
- `TrendChart`：趋势曲线图
- `RingProgress`：环形进度图

### 5.3 页面组件

每个子工序对应独立页面组件，统一使用数据录入 + 历史记录双栏布局。
