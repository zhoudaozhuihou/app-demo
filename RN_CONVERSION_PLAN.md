# React Native Conversion Plan

## HTML 现状分析
- **总体栈**：所有页面通过 CDN 版 Tailwind 与自定义 `tailwind` 配置扩展配色/阴影，并使用 Font Awesome 图标，主体为 375x812 的「phone」容器和暗色渐变背景。【F:dashboard.html†L1-L120】【F:workout.html†L1-L120】
- **Dashboard（dashboard.html）**：顶部状态栏与问候区、实时指标卡片（心率/血氧/步数）、趋势图容器、活动/睡眠/营养摘要卡片，广泛使用玻璃拟态边框与 hover/active 过渡。【F:dashboard.html†L131-L200】
- **Workout（workout.html）**：与 Dashboard 共享视觉框架，包含训练计划与课程列表、进度/目标卡片、交互按钮，强调蓝紫/金色渐变背景与微交互阴影。【F:workout.html†L49-L118】
- **聚合视图（show.html）**：通过四个 iframe 同时嵌入 Dashboard、Training、Sleep、Nutrition 页面，用于展示整体导航关系；跳转关系为平行视图，无显式路由逻辑。【F:show.html†L18-L33】

## 导航与数据流梳理
- **导航结构**：目前为静态并列视图；React Native 中可建 **Tab (Dashboard/Sleep/Workout/Nutrition) + Stack (详情/设置/数据透视)** 组合，保留网页分区语义。
- **数据传递**：现有 HTML 无真实数据绑定，可在 RN 中通过全局状态（Redux Toolkit 或 React Query）管理指标、训练计划、营养日志，Tab/Stack 之间共享 store；通过 deep link 与 URL path 对齐（例如 `app://dashboard`, `app://workout/session/:id`）。

## React Native 项目结构建议
```
app/
  src/
    navigation/ (root stack + tabs, deep link config)
    screens/
      DashboardScreen.tsx
      WorkoutScreen.tsx
      SleepScreen.tsx
      NutritionScreen.tsx
    components/ (卡片、图表、列表项通用组件)
    state/ (Redux slices 或 hooks)
    theme/ (tailwind config、Material UI 主题桥接)
    assets/ (字体、图标映射、图片)
  package.json / tsconfig.json / .eslintrc.js / .prettierrc / ios / android
```

## 关键落地步骤
1. **初始化与工具链**
   - `npx react-native init HealthApp --template react-native-template-typescript`。
   - 配置 ESLint、Prettier、Husky + lint-staged；Gradle/Podfile 保持双平台构建；引入 `tailwind-react-native-classnames` 与 Material UI（`@react-native-material/core` 或 `react-native-paper`）。
2. **样式体系**
   - 将 HTML 的色板与阴影移入 `tailwind.config.js` 与 Material UI 主题，以 `tw\`...\`` + 组件 `style` 结合，统一暗色+玻璃拟态调色板。
   - 公共的 `PhoneContainer`、`GlassCard`、`MicroButton` 组件封装 hover/active/焦点态（移动端用 `Pressable` 和 `ripple/opacity`）。
3. **组件转换**
   - 为每个 HTML 页面创建对应 `Screen`，使用 Material UI 组件（`AppBar`, `Card`, `List`, `IconButton`, `Tabs` 等）替换原生 View/Text；将指标卡片、列表项拆分为可重用组件。
   - 交互逻辑使用 React Hooks；全局数据源通过 Redux Toolkit slice（例如 `metrics`, `workouts`, `sleep`, `nutrition`）。
4. **导航与深链**
   - 安装 React Navigation (stack + bottom-tabs) 与必要依赖；根据 `show.html` 的四分区构建 tab；在 Stack 中放置详情页、过滤器、设置。
   - 配置 `linking` 使路由与 Web URL 对齐；平台特定动画（iOS 原生手势、Android Material motion）。
5. **平台适配**
   - 使用 `SafeAreaView`, `StatusBar`，并处理 Android `BackHandler` 退出与 iOS 手势返回；`Dimensions` + Flexbox 构建响应式；用 `react-native-safe-area-context` 覆盖平板。
6. **测试与交付**
   - 配置 Jest + React Native Testing Library；为卡片组件与导航进行快照/交互测试。
   - CI/CD 输出 Android APK/AAB 与 iOS IPA；集成覆盖率、性能分析与兼容性矩阵报告。

## 备注
- Sleep 与 Nutrition 页面未包含业务逻辑，迁移时可定义模拟数据接口，后续替换为真实 API。
- 可在 RN Debugger/Flipper 中接入性能监控与网络面板，确保与 Web 版指标一致。
