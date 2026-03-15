---
title: AI 模型供应商
description: OpenClaw 支持的 AI 模型供应商配置说明
---

# AI 模型供应商

OpenClaw 支持多家 AI 模型供应商，可根据需要自由切换。

## 支持的供应商

| 供应商 | 推荐模型 | 特点 |
|--------|----------|------|
| OpenAI | GPT-4o | 综合能力强 |
| Anthropic | Claude 3.5 Sonnet | 长上下文、指令遵循佳 |
| Google | Gemini 1.5 Pro | 多模态能力强 |
| Ollama | Llama 3 / Mistral | 本地运行，完全隐私 |
| Groq | Llama 3 | 推理速度极快 |

## 配置示例

```yaml
# ~/.openclaw/config.yaml
provider:
  name: anthropic
  api_key: sk-ant-xxxx
  model: claude-sonnet-4-6
```

或通过命令行：

```bash
openclaw config set provider.name anthropic
openclaw config set provider.api_key sk-ant-xxxx
```
