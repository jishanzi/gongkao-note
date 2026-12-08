import { viteBundler } from '@vuepress/bundler-vite'
import { defaultTheme } from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress'

export default defineUserConfig({
  title: '公考笔记',
  description: '我的备考笔记',
  bundler: viteBundler(),
  theme: defaultTheme(),
  base: '/gongkao-note/'
})