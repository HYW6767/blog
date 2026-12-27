---
title: '欢迎来到我的博客'
description: '介绍这个 Astro 博客的目录结构、写作方式、本地预览和免费部署方法。'
pubDate: '2026-12-24'
category: 'writing'
pinned: true
tags: ['随笔', 'Astro']
---

这是我的第一篇博客文章！站点基于 [Astro](https://astro.build/) 搭建，支持 Markdown / MDX 写作、标签归档、深浅色主题切换、RSS 订阅和站点地图。

## 目录结构

- `src/consts.ts`：修改博客标题和副标题
- `src/content/blog/`：存放所有 Markdown / MDX 文章
- `src/pages/`：站点页面（首页、文章列表、标签页、关于页）
- `src/components/`：公共组件（头部导航、页脚、日期格式化等）
- `src/layouts/BlogPost.astro`：文章详情页布局
- `src/styles/global.css`：全局样式与明暗主题变量

## 如何新建一篇文章

在 `src/content/blog/` 目录下新建一个 `.md` 文件，例如 `hello-world.md`，在文件顶部添加 Frontmatter：

```markdown
---
title: '文章标题'
description: '一句话摘要'
pubDate: '2026-12-25'
tags: ['随笔', '技术']
---

这里开始写正文内容……
```

## 常用命令

```bash
pnpm dev      # 启动本地开发预览服务器
pnpm build    # 构建生产环境静态文件到 dist/
pnpm preview  # 本地预览构建后的 dist/ 产物
```

## 部署上线

将项目推送到 GitHub 仓库后，推荐连接 **Vercel**、**Cloudflare Pages** 或 **GitHub Pages**，以后每次 `git push` 都会自动构建发布。
