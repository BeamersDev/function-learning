# 函数 · 从图像到数分

交互式「函数」课程页面 —— 从函数的图像直觉一路走到数学分析入门，再到泛函分析预备与初步。

React 19 + TypeScript + Vite，单文件打包（`vite-plugin-singlefile`），KaTeX 数学公式，Canvas 交互图。

## 内容

52 节，6 部分（第 5 部分为「泛函分析预备」5-1…5-12，第 6 部分为「泛函分析初步」6-1…6-10）：

| 部分 | 节数 | 内容 |
|---|---|---|
| 一 · 函数基础 | 8 | 函数概念 · 表示法 · 定义域与值域 · 单调性 · 奇偶性 · 周期性 · 有界性 · 反函数与复合函数 |
| 二 · 初等函数族 | 8 | 一次 · 二次 · 幂 · 指数 · 对数 · 三角 · 反三角 · 双曲 |
| 三 · 数分衔接 | 9 | 极限与 ε-δ 直观 · 连续与间断点 · 导数与切线 · 单调性/极值/中值定理 · 二阶导数与凹凸 · 渐近线与函数作图 · 泰勒展开与近似 · 积分与面积（微积分基本定理）· 简单级数与收敛 |
| 四 · 超越与微积分 | 5 | 求导法则与导数表 · 不定积分与换元法 · 定积分的性质与应用 · 超越函数与超越方程 · 增长速率比较 |
| 五 · 泛函分析预备 | 12 | 集合与映射（单射·满射·双射·可数性·Cantor 对角线）· ε-N 与 ε-δ 推理复习（量词顺序·证明模板）· 实数完备性（sup/inf·确界原理·Cauchy 准则·Bolzano–Weierstrass）· 上下极限（limsup·liminf）· 常用不等式（三角·AM–GM·Cauchy–Schwarz·Minkowski·Jensen）· 实数的构造（有理数 Cauchy 列完备化）· 数列与级数回顾（绝对/条件收敛）· 函数列与函数项级数的一致收敛（逐点 vs 一致）· 连续性与一致连续（Heine–Cantor 定理）· 点集拓扑初步（开集·闭集·闭包·连续，R² 例子）· 紧致与连通（开覆盖·Heine–Borel·最值/介值定理，Rⁿ 例子）· 代数预备（域·线性空间·基·内积与范数） |
| 六 · 泛函分析初步 | 10 | 从函数到映射（度量空间·开球·连续）· 赋范空间与范数 · 内积空间与 Cauchy–Schwarz 不等式 · 收敛、Cauchy 列与完备性 · Hilbert 空间与正交投影 · 压缩映射原理 · 有界线性算子与算子范数 · 有界线性泛函与对偶空间 · 紧性与有限维、无穷维的区别 · 谱与特征值：从矩阵到微分算子 |

每节包含：讲解正文与公式（KaTeX）、Canvas 交互图（参数可拖）、可点开答案的小测。

## 结构

```
index.html                 Vite 入口（深色主题内联脚本）
src/main.tsx               BrowserRouter(basename = /functions) + KaTeX CSS
src/App.tsx                路由：/ 与 /:sectionId → SectionPage
src/components/Layout.tsx  侧栏（返回 study 首页 · 课程名 · 进度 · TOC · 清除进度）+ 移动端抽屉 + 主题按钮
src/pages/SectionPage.tsx  节标题 .sec-head + dangerouslySetInnerHTML 正文 + init + pager
src/engine.ts              绘图 / 滑块 / 小测绑定 / KaTeX 渲染 / 进度存储（原单文件版引擎）
src/content/sections.ts    52 节内容（html 字符串 + canvas init）
src/index.css              纸墨配色（浅/深）与全部版式
scripts/inline-favicon.mjs 构建后把 favicon 内联成 data URI
```

## 功能

- 路径路由 `/functions/<chapter>-<section>`（如 `/functions/3-8`），兼容旧 `#/3-8` hash 链接
- 章节 TOC 分组、上一节 / 下一节、左右方向键翻节、移动端目录抽屉
- 学习进度存 localStorage（`functions-course-progress-v1`）
- 浅色 / 深色主题（`data-theme` + `study-theme`），canvas 随主题重画
- 响应式布局，键盘焦点样式，respect `prefers-reduced-motion`
- 草稿纸视觉：纸色 `#eef2ec` / 墨色 `#17251f` / 高亮黄 `#f1d84a`

## 本地开发

```bash
npm install
npm run dev      # http://localhost:5173/functions/1-1
npm run build    # → dist/index.html（单文件，自包含）
```

构建产物 `dist/index.html` 为自包含单文件，挂到静态服务器 `/functions/` 即可；GitHub Pages 由 `.github/workflows/deploy.yml` 自动部署：

线上版本：<https://beamersdev.github.io/function-learning/>

## License

MIT
