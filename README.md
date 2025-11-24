# 电商商品列表页与详情页实战项目

## 一、项目简介

本项目是前端开发课程的课后作业，实现了一个简易电商平台的 **商品列表页 + 商品详情页**，包括：

- 商品筛选（分类、价格区间）
- 商品排序（价格、销量）
- 分页展示
- 商品详情展示
- 规格选择
- 加入购物车、购物车管理

项目使用 **Vite + React 18** 搭建，配合 **Ant Design** 做 UI、使用 **Redux Toolkit** 做全局状态管理，并通过 **Mock.js** 生成模拟商品数据。

---

## 二、技术栈

- 构建工具：Vite
- 前端框架：React 18
- UI 组件库：Ant Design
- 路由：React Router DOM
- 状态管理：Redux Toolkit + react-redux
- 数据模拟：Mock.js
- 语言：JavaScript / JSX

---

## 三、项目功能

### 1. 商品列表页

- 展示商品卡片（图片、名称、价格、销量）
- 支持筛选：
  - 按分类筛选（手机 / 电脑 / 耳机 / 家电 / 全部）
  - 按价格区间筛选（最低价 / 最高价）
- 支持排序：
  - 默认排序
  - 价格从低到高
  - 价格从高到低
  - 销量优先
- 支持分页：
  - 每页固定条数
  - 使用 Ant Design 的 Pagination 组件
- 支持响应式布局：
  - 小屏一行 2 个商品
  - 中屏一行 3 个商品
  - 大屏一行 4 个商品

### 2. 商品详情页

- 展示单个商品的：
  - 图片
  - 名称
  - 价格
  - 销量
  - 描述
- 规格选择：
  - 颜色（黑色 / 白色 / 蓝色）
  - 容量（64G / 128G / 256G）
- 未选全规格时，按钮提示“请选择完整规格”
- 点击“加入购物车”，将当前规格的商品加入购物车

### 3. 购物车功能

- 顶部导航栏右上角显示购物车图标和数量角标
- 点击图标弹出购物车抽屉：
  - 展示所有已加入的商品（名称、单价、规格、数量）
  - 支持修改数量
  - 支持删除单条
  - 支持一键清空
  - 自动计算合计金额

---



## 四、关键实现说明
### 1. 状态管理（Redux Toolkit）

- productsSlice.js
  - allProducts：所有商品（由 Mock.js 一次性生成）
  - filtered：根据筛选和排序计算后的商品列表
  - filter：当前筛选条件（分类、价格区间、排序方式）
  - pagination：分页信息（当前页、每页数量）
  - 提供的 action：
    - setCategory：设置分类
    - setPriceRange：设置价格区间
    - setSort：设置排序方式
    - setPage：切换分页

- cartSlice.js
  - items：购物车商品列表（包含 id、名称、价格、数量、规格描述）
  - visible：购物车抽屉是否显示
  - 提供的 action：
    - addToCart：加入购物车（同一商品+同一规格会合并数量）
    - removeFromCart：移除某一项
    - changeQuantity：修改数量
    - clearCart：清空购物车
    - toggleCart：显示 / 隐藏购物车抽屉

### 2. 数据模拟（Mock.js）

- 在 src/mock/products.js 中使用 Mock.js 自动生成 50 条商品数据，包括：
  - 随机中文标题、描述
  - 随机分类（手机 / 电脑 / 耳机 / 家电）
  - 随机价格、销量
  - 使用 Random.image 生成不同底色的占位图
  - 固定的规格字段（颜色、容量）

### 3. 组件拆分与通信

- 通用组件（FilterBar、PaginationBar、HeaderBar）面向多个页面复用。
- 业务组件（ProductCard、SpecSelector、CartDrawer）围绕电商业务场景开发。
- 页面组件通过 props 向子组件传递数据和回调函数，同时结合 Redux 存储全局状态。

### 4. 响应式布局

- 使用 Ant Design 的 Row、Col 栅格系统进行响应式布局：
  - xs={12}：手机端每行 2 个商品
  - sm={8}：平板端每行 3 个商品
  - md={6} / lg={6}：桌面端每行 4 个商品

- 顶部筛选条使用 Row + Col，在窄屏时自动换行。


## 六、本地运行
### 安装依赖
- npm install
### 启动开发环境
- npm run dev

- 浏览器访问：http://localhost:5173/


## 七、项目结构

```text
ecommerce-vite
├─ src
│  ├─ main.jsx              # 项目入口，挂载 React、配置 Router 和 Redux Provider
│  ├─ App.jsx               # 根组件，配置路由和整体布局
│  ├─ index.css             # 全局样式
│  ├─ mock
│  │  └─ products.js        # 使用 Mock.js 生成模拟商品数据
│  ├─ store                 # 全局状态管理（Redux Toolkit）
│  │  ├─ index.js           # 配置 store
│  │  ├─ productsSlice.js   # 商品列表、筛选、排序、分页相关状态
│  │  └─ cartSlice.js       # 购物车相关状态
│  ├─ components
│  │  ├─ layout
│  │  │  └─ HeaderBar.jsx   # 顶部导航栏（标题 + 购物车入口）
│  │  ├─ common
│  │  │  ├─ FilterBar.jsx   # 筛选条（分类、价格区间、排序）
│  │  │  └─ PaginationBar.jsx # 分页组件
│  │  ├─ products
│  │  │  ├─ ProductCard.jsx # 商品卡片
│  │  │  └─ SpecSelector.jsx# 规格选择器
│  │  └─ cart
│  │     └─ CartDrawer.jsx  # 购物车抽屉
│  └─ pages
│     ├─ ProductListPage.jsx   # 商品列表页
│     └─ ProductDetailPage.jsx # 商品详情页
└─ ...