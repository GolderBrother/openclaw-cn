# OpenClaw 中文网

> OpenClaw 官方文档中文翻译站，附 CLI 命令大全、斜杠命令速查等实用内容。

**官网**：openclaw-cn.com | **原版文档**：docs.openclaw.ai

## 本地开发

```bash
pnpm install
pnpm dev      # 启动开发服务器 http://localhost:4321
pnpm build    # 构建静态产物
pnpm preview  # 预览构建结果
```

## 目录结构

```
src/
├── content/docs/zh/     # 全部中文文档（Markdown / MDX）
│   ├── getting-started/ # 快速开始
│   ├── core-concepts/   # 核心概念
│   ├── channels/        # 渠道接入
│   ├── tools/           # 工具与技能
│   ├── providers/       # AI 供应商
│   ├── platforms/       # 平台支持
│   ├── cli/             # CLI 命令大全（速查）
│   └── slash-commands/  # 斜杠命令大全（速查）
├── components/
│   └── CommandTable.astro  # 命令速查表组件
└── styles/
    └── custom.css
```

## 参与贡献

1. Fork 本仓库
2. 在 `src/content/docs/zh/` 下找到对应文档翻译或修正
3. 提交 PR，标题注明文档路径

## 部署

推荐 Cloudflare Pages：

```bash
# Build command
pnpm build

# Output directory
dist
```
