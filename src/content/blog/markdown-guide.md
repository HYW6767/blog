---
title: 'Markdown 写作示例'
description: '演示标题、列表、引用、代码块、表格等常用 Markdown 排版效果。'
pubDate: '2026-12-23'
category: 'notes'
tags: ['教程', 'Markdown']
---

这篇文章演示博客中常用的 Markdown 语法与排版效果，方便你写作时参考。

## 文本格式

可以使用 **加粗**、*斜体*、~~删除线~~ 以及 `行内代码` 来强调重点内容，也可以插入 [外部链接](https://docs.astro.build)。

## 列表

- 支持无序列表
- 支持嵌套结构
  - 子项 A
  - 子项 B

1. 也可以写有序列表
2. 第二步
3. 第三步

## 引用

> 写作是最好的思考方式之一。把脑海中的想法落到文字里，往往能看得更清楚。

## 代码块

```ts
export function greet(name: string): string {
	return `你好，${name}！欢迎来到我的博客。`;
}

console.log(greet('世界'));
```

## 表格

| 命令 | 作用 |
| :--- | :--- |
| `pnpm dev` | 启动本地开发服务器 |
| `pnpm build` | 构建静态站点 |
| `pnpm preview` | 预览构建产物 |
