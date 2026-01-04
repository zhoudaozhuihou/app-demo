# Health RN Demo

基于 React Native + TypeScript 的跨平台健康仪表盘示例，将仓库中的 HTML 原型转换为移动端组件，包括运动、营养、睡眠与趋势模块。

## 主要特性
- 使用 React Navigation 构建 Tab 导航并预置深链接配置。
- 采用 React Native Paper 提供 Material 风格组件，结合 `twrnc` 支持 Tailwind 风格的样式书写。
- 按页面拆分的屏幕：仪表盘、运动、营养、睡眠、趋势，包含核心统计卡片与计划卡片。
- 预置 ESLint + Prettier + TypeScript 配置，便于持续开发与 CI 接入。
- 新增 React Native Web + Vite 入口，便于在浏览器中预览界面。

## 快速开始
1. 安装依赖：
   ```bash
   npm install
   ```
2. Web 预览（无需原生构建）：
   ```bash
   npm run web
   ```
   访问 http://localhost:5173 即可看到界面。
3. 启动 Metro：
   ```bash
   npm run start
   ```
4. 运行到设备：
   ```bash
   npm run android
   npm run ios
   ```

> 注：本仓库未包含原生构建产物，请使用 `react-native init` 生成的 Android/iOS 目录或通过现有项目集成本源码。

## 目录结构
```
.
├── App.tsx              # 主题与 Provider 包装
├── src
│   ├── navigation       # Tab + Stack 导航定义
│   ├── screens          # 五大功能屏幕
│   ├── components       # 复用的统计卡片、Chip 等
│   ├── theme            # Tailwind 工具封装
│   └── web              # React Native Web 入口
├── index.html           # Vite Web 入口模板
└── tailwind.config.js   # 颜色与设计令牌
```

## 测试与质量
- 运行单元测试：`npm test`
- 代码质量：`npm run lint`
- Web 构建：`npm run build:web`
