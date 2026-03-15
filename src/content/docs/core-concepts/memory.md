---
title: 持久记忆
description: OpenClaw 如何跨会话记忆用户偏好和上下文
---

# 持久记忆

OpenClaw 的记忆系统让 AI 助手跨会话"记住"你的偏好、习惯和重要信息，无需每次重复说明。

## 工作原理

每次对话结束后，OpenClaw 会自动提取关键信息写入记忆库。下次对话时自动载入相关记忆作为上下文。

## 手动管理记忆

在聊天中：
```
/remember 我每天早上 9 点开始工作，不喜欢在上午安排会议
/forget 上午不开会
/memory  # 查看所有记忆
```

通过 CLI：
```bash
openclaw memory list
openclaw memory clear --confirm
```

## 记忆存储位置

记忆文件存储在本地：`~/.openclaw/memory/`，不会上传到任何服务器。
