# AGENTS.md

本文件为 AI 编码助手提供本仓库的项目结构、开发约定、内容规范与设计系统指引。

## 项目概览（Project Overview）

- 作者 / 维护者 ID：**HYW**
- 基于 **Astro 7.5**（`astro ^7.5.2`）构建的静态中文个人博客（`lang="zh-CN"`）。
- 核心集成与依赖：`@astrojs/mdx`、`@astrojs/rss`、`@astrojs/sitemap`、`sharp`。
- 运行环境与工具链：
  - 包管理器：`pnpm`
  - 模块系统：ESM（`"type": "module"`）
  - Node.js：`>=22.23.4`
  - TypeScript：继承 `astro/tsconfigs/strict`，开启 `strictNullChecks: true`
- 架构原则：纯 Astro 静态生成（SSG），零前端 UI 框架依赖；使用原生 CSS、内联几何 SVG 与极简内联脚本。

## 开发与常用命令（Development & Commands）

| 命令 | 说明 |
| :--- | :--- |
| `pnpm install` | 安装依赖 |
| `pnpm dev` | 启动本地开发服务器 |
| `pnpm build` | 执行类型/内容校验并构建生产静态产物到 `dist/` |
| `pnpm preview` | 本地预览 `dist/` 构建产物 |
| `pnpm astro check` | 运行 Astro / TypeScript 检查 |

启动开发服务器时，使用后台模式：

```bash
astro dev --background
```

使用以下指令管理后台开发服务器：

```bash
astro dev status
astro dev logs
astro dev stop
```

**变更验证**：修改页面、组件、Content Schema 或配置文件后，应运行 `pnpm build` 验证类型、内容校验与静态产物构建是否正常。

## 目录结构（Project Structure）

```text
├── astro.config.mjs         # 站点配置、集成与本地字体配置
├── package.json
├── tsconfig.json
├── public/                  # 直接暴露到站点根目录的静态文件（favicon.svg、favicon.ico）
└── src/
    ├── assets/              # 需经 Astro / Sharp 优化的本地图片与字体
    │   └── fonts/           # Atkinson 本地字体（atkinson-regular.woff、atkinson-bold.woff）
    ├── components/          # 公共组件
    │   ├── BaseHead.astro       # 全局 <head>、样式引入、字体预加载、防闪烁主题脚本、SEO/OG/RSS
    │   ├── Header.astro         # 顶部吸顶导航栏与主题切换按钮（#theme-toggle）
    │   ├── HeaderLink.astro     # 导航链接（带 active 状态）
    │   ├── Footer.astro         # 页脚与订阅/归档链接
    │   └── FormattedDate.astro  # 统一日期格式化（YYYY.MM.DD 等宽格式）
    ├── content/
    │   └── blog/            # Markdown / MDX 文章目录
    ├── content.config.ts    # Content Collections 定义与 Zod Schema 校验
    ├── consts.ts            # 全局站点常量（SITE_TITLE、SITE_DESCRIPTION、SITE_AUTHOR）
    ├── layouts/
    │   └── BlogPost.astro   # 文章详情页布局
    ├── pages/               # 文件路由与端点
    │   ├── index.astro          # 首页（/）
    │   ├── blog/index.astro     # 文章列表页（/blog）
    │   ├── blog/[...slug].astro # 文章详情页（/blog/<id>/）
    │   ├── tags/index.astro     # 标签归档页（/tags）
    │   ├── tags/[tag].astro     # 标签筛选页（/tags/<tag>/）
    │   ├── about.astro          # 关于页（/about）
    │   └── rss.xml.js           # RSS 订阅源（/rss.xml）
    └── styles/
        └── global.css       # 全局设计系统、暗/亮双主题变量与可复用样式类
```

- `astro.config.mjs` 中的 `site` 为正式部署域名 `https://blog.hyw67.workers.dev`。
- `astro.config.mjs` 已配置 `mdx()`、`sitemap()` 集成及本地字体 `Atkinson`（CSS 变量 `--font-atkinson`）。

## 内容创作与 Frontmatter 规范（Content & Schema）

- 所有文章存放在 `src/content/blog/`，由 `src/content.config.ts` 中的 `glob` loader 扫描 `**/*.{md,mdx}`。
- 文件名（不含扩展名）作为文章 `id`，对应生成路由 `/blog/<id>/`。
- Frontmatter 必须严格遵循 `src/content.config.ts` 定义的 Zod Schema：

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `title` | `string` | 是 | 文章标题 |
| `description` | `string` | 是 | 文章摘要，用于列表展示与 SEO/OG 描述 |
| `pubDate` | `Date`（`z.coerce.date()`） | 是 | 发布日期，推荐使用 `'YYYY-MM-DD'` |
| `updatedDate` | `Date`（`z.coerce.date()`） | 否 | 更新日期 |
| `heroImage` | `image()` | 否 | 封面图，使用相对路径指向 `src/assets/` 下的图片 |
| `tags` | `string[]` | 否 | 标签列表，默认 `[]`；会自动生成 `/tags/<tag>/` 归档页 |

- **标签链接编码**：在模板中拼接标签页 URL 时，必须使用 `encodeURIComponent(tag)`（如 ``href={`/tags/${encodeURIComponent(tag)}/`}``）。
- **排序与日期**：文章列表统一按 `pubDate` 降序排列；日期展示统一使用 `src/components/FormattedDate.astro`（`YYYY.MM.DD` 等宽格式）。

## 视觉设计系统与主题规范（Design System & Styling）

- **风格定位**：原创 **Schema / Blueprint Archive（蓝图档案风）**，面向中文长文阅读优化（`line-height: 1.85`，主内容区宽度 `820px`）。
- **暗 / 亮双主题机制**：
  - 默认启用暗域蓝图风（`dark`，定义于 `:root`），支持切换至档案纸本浅色主题（`[data-theme='light']`）。
  - `src/components/BaseHead.astro` 中的内联防闪烁脚本在 `<head>` 阶段读取 `localStorage.getItem('theme')` 并设置 `document.documentElement.dataset.theme`。
  - `src/components/Header.astro` 中的 `#theme-toggle` 按钮负责切换并持久化 `theme` 到 `localStorage`。
- **CSS 变量约束**：编写或修改样式时，**必须使用 `src/styles/global.css` 中定义的语义化变量**，禁止硬编码会破坏双主题对比度的颜色值：
  - 背景与表面：`--bg`、`--bg-grid`、`--surface`、`--surface-subtle`、`--surface-hover`
  - 文字：`--ink-title`、`--ink-body`、`--ink-muted`
  - 强调与边框：`--accent`、`--accent-bright`、`--accent-soft`、`--gold`、`--gold-dim`、`--gold-soft`、`--border`、`--border-strong`、`--corner-color`、`--rail-line`
  - 字体：`--font-sans`、`--font-serif`、`--font-mono`
- **复用全局样式类**：优先使用 `src/styles/global.css` 提供的组件类，避免重复实现相同视觉结构：
  - 面板与标题：`.schema-panel`、`.schema-kicker`、`.page-header`、`.schema-divider`
  - 节点列表：`.schema-node-list`、`.schema-node-item`、`.node-marker`
  - 标签与按钮：`.tag-list`、`.tag-pill`、`.btn`、`.btn-primary`
- **响应式断点**：通用移动端断点为 `max-width: 720px`；导航栏细节断点为 `max-width: 600px`。

## 开发与维护约定（Conventions）

- **本地先行、确认后推送**：更新博客内容或代码时，必须先在本地修改并完成预览/构建验证，待用户确认无误后再执行 `git push` 推送到远程仓库。
- **保持轻量**：无充分理由不要引入 React、Vue、Svelte、Tailwind 等额外前端框架或重量级依赖。
- **页面完整性**：所有 HTML 页面必须声明 `<html lang="zh-CN">` 并引入 `<BaseHead title={...} description={...} />`（统一负责加载 `global.css`、字体预加载、主题防闪烁、Canonical/OG/Twitter/Sitemap/RSS 元信息）。
- **路由与订阅同步**：若调整文章 URL 结构或正式部署域名，请同步检查 `astro.config.mjs` 的 `site` 配置与 `src/pages/rss.xml.js` 中的 `link` 生成逻辑。
- **静态资源规范**：正文插图与封面图放在 `src/assets/` 以启用 Astro/Sharp 构建优化；`public/` 仅放无需构建处理的根路径文件（如 `favicon.svg`、`favicon.ico`）。

## 官方文档参考（Documentation）

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
