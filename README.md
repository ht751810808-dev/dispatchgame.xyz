# Dispatch Game 指南网站

这是一个基于 Next.js 构建的 Dispatch Game 游戏指南网站。

## 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **内容**: Markdown + Gray Matter
- **渲染**: React Markdown

## 项目结构

```
dispatch-game/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # 根布局（Header + Footer）
│   ├── page.tsx             # 首页
│   ├── globals.css          # 全局样式
│   └── guides/              # 指南页面
│       ├── page.tsx         # 指南列表页
│       └── [slug]/          # 动态指南页面
│           └── page.tsx
├── components/              # React 组件
│   ├── Header.tsx          # 网站头部导航
│   ├── Footer.tsx          # 网站底部
│   └── GuideCard.tsx       # 指南卡片组件
├── lib/                     # 工具函数
│   └── posts.ts            # Markdown 文件处理
├── content/                 # 内容目录
│   └── guides/             # Markdown 指南文件
│       ├── chapter-1-walkthrough.md
│       ├── character-guide-robert.md
│       ├── all-achievements.md
│       ├── beginner-tips.md
│       ├── complete-walkthrough.md
│       ├── chapter-1-guide.md
│       ├── character-guide.md
│       ├── achievement-guide.md
│       └── bomb-puzzle-chapter-4.md
└── public/                  # 静态资源

```

## 功能特性

### 1. 首页
- 渐变色英雄区域
- 游戏简介
- 最新指南展示（前6篇）

### 2. 指南列表页
- 展示所有指南文章
- 卡片式布局
- 响应式设计

### 3. 指南详情页
- Markdown 内容渲染
- 自动生成元数据（SEO优化）
- 阅读时间估算
- 静态生成优化

### 4. 组件系统
- **Header**: 固定顶部导航
- **Footer**: 免责声明
- **GuideCard**: 可复用的指南卡片

## 开始使用

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```

访问 `http://localhost:3000`

### 生产构建
```bash
npm run build
npm start
```

## 添加新指南

在 `content/guides/` 目录下创建新的 `.md` 文件：

```markdown
---
title: "你的指南标题"
date: "2025-11-07"
excerpt: "简短描述"
---

# 指南内容

正文内容...
```

文件会自动被检测和渲染！

## 已创建的指南

1. **Chapter 1 Walkthrough** - 第一章完整攻略
2. **Character Guide: Robert** - Robert 角色指南
3. **All Achievements** - 全成就指南
4. **Beginner Tips** - 新手必读的10个技巧
5. **Complete Walkthrough** - 完整攻略概览
6. **Chapter 1 Guide** - 第一章详细指南
7. **Character Guide** - 全角色指南
8. **Achievement Guide** - 详细成就指南
9. **Bomb Puzzle Chapter 4** - 第四章炸弹谜题解决方案

## SEO 优化

- 元数据配置完善
- 描述性标题和摘要
- 自动生成的页面元数据
- 关键词优化

## 样式特点

- 🎨 现代渐变色设计
- 📱 完全响应式布局
- 🎯 清晰的视觉层次
- ✨ 流畅的悬停效果
- 📖 优化的阅读体验

## 部署

### Vercel（推荐）
```bash
vercel
```

### 其他平台
```bash
npm run build
# 部署 .next 目录
```

## 自定义

### 修改主题颜色
编辑 `tailwind.config.ts` 中的颜色配置

### 修改布局
- Header: `components/Header.tsx`
- Footer: `components/Footer.tsx`
- 主布局: `app/layout.tsx`

### 添加新页面
在 `app/` 目录下创建新的目录和 `page.tsx` 文件

## 许可

本项目为 Dispatch Game 的非官方粉丝指南网站，与 AdHoc Studio 或官方游戏无关。

## 技术支持

如有问题，请检查：
- Node.js 版本 >= 18
- 依赖是否正确安装
- 端口 3000 是否被占用
