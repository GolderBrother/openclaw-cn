---
title: 安装
description: 在 macOS 和 Linux 上安装 OpenClaw 的详细步骤
---

import { Tabs, TabItem } from '@astrojs/starlight/components'
import { Steps } from '@astrojs/starlight/components'

# 安装 OpenClaw

## 系统要求

- **操作系统**：macOS 12+、Ubuntu 20.04+、Debian 11+
- **Node.js**：18.0 及以上
- **内存**：建议 4GB+

## 安装方式

<Tabs>
  <TabItem label="macOS（推荐）">

```bash
curl -fsSL https://openclaw.ai/install.sh | bash
```

安装完成后，通过 macOS 应用图标启动，或运行：

```bash
openclaw start
```

  </TabItem>
  <TabItem label="Linux">

```bash
curl -fsSL https://openclaw.ai/install.sh | bash
```

  </TabItem>
  <TabItem label="npm">

```bash
npm install -g openclaw
```

  </TabItem>
  <TabItem label="Docker">

```bash
docker run -d \
  --name openclaw \
  -p 3000:3000 \
  -v ~/.openclaw:/root/.openclaw \
  openclaw/openclaw:latest
```

  </TabItem>
</Tabs>

## 验证安装

```bash
openclaw --version
```

## 下一步

<Steps>
1. 运行 `openclaw start` 启动服务
2. 访问控制台 `http://localhost:3000`
3. 前往 [初始配置向导](/zh/getting-started/wizard/) 完成配置
</Steps>
