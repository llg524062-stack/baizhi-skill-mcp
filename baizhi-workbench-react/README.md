# 百智AI工作台 - React 还原版

基于原页面 HTML/CSS 资源与线上页面结构，使用 **React + Ant Design + Tailwind CSS** 1:1 还原「百智AI工作台」首页。

## 预览

### 本机开发

```bash
cd baizhi-workbench-react
npm install
npm run dev
```

- 本机：**http://localhost:5173**
- 同一局域网：**http://<你的电脑IP>:5173**（Vite 已配置 `host: 0.0.0.0`）

### 固定预览端口

```bash
npm run preview
```

- 固定预览地址：**http://localhost:5173**
- 这个命令会直接在固定端口 `5173` 启动本地预览，适合日常查看页面

如果你想用生产构建产物预览：

```bash
npm run preview:prod
```

### 公网分享（任何人可访问）

**终端 1** — 启动固定预览服务：

```bash
npm run preview
```

**终端 2** — 创建公网隧道：

```bash
npm run share
```

终端会输出类似 `https://xxx.trycloudflare.com` 的地址，将该链接发给他人即可访问。

> 说明：Quick Tunnel 为临时链接，关闭终端后失效；适合演示与评审，长期对外请部署到 Vercel / 云服务器等。

## 技术栈

- React 18 + TypeScript
- Ant Design 5（按钮、Tooltip、Dropdown、Badge 等）
- Tailwind CSS（与原页面 utility class 对齐）
- Vite 6

## 项目结构

```
src/
├── components/
│   ├── layout/          # 侧边栏、顶栏、任务列表
│   └── home/            # 首页核心组件
├── data/mockData.ts     # 模拟数据（智能体、案例、任务）
├── styles/index.css     # @layer base/components/utilities
└── App.tsx
public/assets/           # 原页面 CSS 与图片资源
```

## 还原要点

- **布局**：280px 侧边栏 + 48px 顶栏 + 居中主内容区
- **首页**：活动 Banner、TypeIt 欢迎标题、渐变「百智AI工作台」、任务输入框、推荐问题、智能体选择 Tab + 卡片、优秀案例网格
- **样式**：引入原 `index-DQX1k_HY.css` 等 CSS，并补充 `@layer` 分层样式
- **颜色**：主色 `#165DFF`，渐变 `#004eff → #4f1eff`

## 说明

原文件夹仅包含打包后的 JS/CSS 资源（无完整 HTML），本还原基于线上 chunk 逆向提取 DOM 结构与 UI 文案，配合本地 CSS/图片资产实现视觉对齐。
