// @ts-check
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'

export default defineConfig({
  integrations: [
    starlight({
      title: 'OpenClaw 中文网',
      description: 'OpenClaw 官方文档中文翻译，附 CLI 命令大全、斜杠命令速查等实用内容',
      logo: {
        light: './src/assets/logo-light.svg',
        dark: './src/assets/logo-dark.svg',
        replacesTitle: false,
      },
      expressiveCode: {
        themes: ['github-dark', 'github-light'],
        styleOverrides: {
          borderRadius: '10px',
          borderColor: '#222222',
        },
      },
      defaultLocale: 'root',
      locales: {
        root: { label: '简体中文', lang: 'zh-CN' },
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/openclaw/openclaw' },
        { icon: 'discord', label: 'Discord', href: 'https://discord.gg/openclaw' },
      ],
      editLink: {
        baseUrl: 'https://github.com/your-org/openclaw-cn/edit/main/',
      },
      sidebar: [
        {
          label: '快速开始',
          items: [
            { label: '简介', slug: 'getting-started/introduction' },
            { label: '安装', slug: 'getting-started/installation' },
            { label: '初始配置向导', slug: 'getting-started/wizard' },
          ],
        },
        {
          label: '代理',
          items: [
            { label: 'Agent 代理', slug: 'core-concepts/agents' },
            { label: '持久记忆', slug: 'core-concepts/memory' },
            { label: '会话管理', slug: 'core-concepts/sessions' },
          ],
        },
        {
          label: '消息渠道',
          items: [
            { label: '概览', slug: 'channels/overview' },
            { label: 'WhatsApp', slug: 'channels/whatsapp' },
            { label: 'Telegram', slug: 'channels/telegram' },
            { label: 'Discord', slug: 'channels/discord' },
            { label: 'Slack', slug: 'channels/slack' },
          ],
        },
        {
          label: '工具',
          items: [
            { label: '内置工具', slug: 'tools/built-in' },
            { label: '安装技能', slug: 'tools/skills' },
            { label: '浏览器控制', slug: 'tools/browser' },
            { label: 'Bash 系统访问', slug: 'tools/bash' },
          ],
        },
        {
          label: '模型',
          items: [
            { label: '供应商概览', slug: 'providers/overview' },
          ],
        },
        {
          label: '平台',
          items: [
            { label: 'macOS', slug: 'platforms/macos' },
            { label: 'Linux', slug: 'platforms/linux' },
            { label: 'iOS', slug: 'platforms/ios' },
            { label: 'Android', slug: 'platforms/android' },
          ],
        },
        {
          label: '参考',
          badge: { text: '独家', variant: 'tip' },
          items: [
            { label: 'CLI 命令大全', slug: 'cli/reference' },
            { label: '斜杠命令大全', slug: 'slash-commands/reference' },
          ],
        },
      ],
      customCss: ['./src/styles/custom.css'],
    }),
  ],
})
