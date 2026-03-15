---
title: 初始配置向导
description: 使用向导完成 OpenClaw 的首次配置
---

import { Steps } from '@astrojs/starlight/components'

# 初始配置向导

首次启动后，OpenClaw 会引导你完成以下配置步骤：

<Steps>

1. **选择 AI 模型供应商**

   支持 OpenAI、Anthropic、Google Gemini、本地 Ollama 等。填入对应的 API Key。

2. **连接聊天渠道**

   选择你希望用来操控 OpenClaw 的聊天应用（WhatsApp / Telegram / Discord / Slack）。

   扫描二维码或填入 Bot Token 完成绑定。

3. **授权系统权限**

   根据需要授予邮件、日历、浏览器控制等权限。

4. **发送第一条消息**

   打开已绑定的聊天应用，发送 `你好` 测试连接是否正常。

</Steps>

## 手动配置

如果跳过了向导，可以手动编辑配置文件：

```bash
# 打开配置文件
openclaw config edit
```

配置文件位于 `~/.openclaw/config.yaml`。

详细配置项参见 [CLI 命令大全](/zh/cli/reference/)。
