/*
 * @Author: okstop okstop.sh@gmail.com
 * @Date: 2025-08-06 08:55:04
 * @LastEditors: okstop okstop.sh@gmail.com
 * @LastEditTime: 2025-08-06 14:35:51
 * @FilePath: \book\.vitepress\config.mts
 * @Description:
 * SEO：设置环境变量 VITE_SITE_URL 为线上完整站点根地址（无末尾斜杠，如 https://doc.example.com），
 * 构建时会生成 sitemap.xml，并为每页注入 canonical 与 Open Graph 等 meta。
 */

import { defineConfig } from 'vitepress'

const siteUrl = (process.env.VITE_SITE_URL || '').replace(/\/$/, '')

/** 将构建时的 md 路径转为站点路径（与默认 cleanUrls: false 的 .html 输出一致） */
function mdPageToSitePath(page: string): string {
  if (page === '404.md') return '/404.html'
  const s = page.replace(/\\/g, '/').replace(/\.md$/, '')
  return `/${s}.html`
}

function withBase(base: string, path: string): string {
  const b = base.replace(/\/$/, '') || ''
  const p = path.startsWith('/') ? path : `/${path}`
  return b ? `${b}${p}` : p
}

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base: process.env.VITEPRESS_BASE || '/',
  lang: 'zh-CN',
  title: 'vDisk 用户手册',
  titleTemplate: ':title - vDisk 云桌面用户手册',
  description:
    'vDisk 云桌面集控管理平台用户手册：安装部署、桌面管理、个人网盘、课表与运维等说明。',
  lastUpdated: true,
  head: [
    ['meta', { name: 'keywords', content: 'vDisk,云桌面,用户手册,澄成软件,电子教室,桌面管理' }],
    ['meta', { property: 'og:site_name', content: '澄成软件帮助中心' }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
  ],
  ...(siteUrl
    ? {
        sitemap: {
          hostname: siteUrl,
        },
      }
    : {}),
  async transformHead({ page, siteData, title, description }) {
    if (!siteUrl || page === '404.md') return []
    const path = mdPageToSitePath(page)
    const canonical = `${siteUrl}${withBase(siteData.base, path)}`
    return [
      ['link', { rel: 'canonical', href: canonical }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: canonical }],
      ['meta', { property: 'og:type', content: 'article' }],
      ['meta', { property: 'og:locale', content: 'zh_CN' }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
    ]
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
   outline: [1, 2], // 默认就是这个，表示展示 ## 和 ### 的标题
   outlineTitle: '章节导航', // ← 修改这里

   sidebar: {
  '/marketing/': [
    {
      text: '资源中心',
      items: [
        { text: '资源中心首页', link: '/marketing/index' },
        { text: '高校 AI 教学环境建设方案', link: '/marketing/gaoxiao-ai-jiaoxue-fangan' },
      ],
    },
  ],
  '/vdisk5/': [
    {
      text: 'vDisk5 用户手册',
      items: [
        { text: '快速部署', link: '/vdisk5/index' },
        { text: '个人网盘', link: '/vdisk5/gerenwangpan' },
        {
          text: '镜像与部署',
          items: [
            { text: '制作镜像 windows', link: '/vdisk5/create_windows_img' },
            { text: '制作镜像 linux 信创等', link: '/vdisk5/create_linux_img' },
            { text: '如何异构部署系统', link: '/vdisk5/yigoubushuxitong' },
            { text: '如何制作启动U盘', link: '/vdisk5/zhizuoqidongUpan' },
            { text: '网络启动时，如何直接更新镜像', link: '/vdisk5/wangluoqidonggengxinjingxiang' },
          ]
        },
        {
          text: '桌面管理',
          items: [
            { text: '增加/删除(挂载)桌面', link: '/vdisk5/zengjiashanchuguazaizhuomian' },
            { text: '如何使用桌面市场部署桌面', link: '/vdisk5/zhuomianshichangbushu' },
            { text: '如何修改访问模式', link: '/vdisk5/ruhexiugaifangwenmoshi' },
            { text: '如何设置侧边栏信息区', link: '/vdisk5/cebianlanxinxi' },
            { text: '如何批量设置桌面壁纸', link: '/vdisk5/piliangzhuomianbizhi' },
            { text: '如何使用开机选单', link: '/vdisk5/shiyongkaijixuandan' },
            { text: '启动菜单使用说明', link: '/vdisk5/qidongcaidanshiyongshuoming' },
            { text: '如何隐藏指定系统', link: '/vdisk5/yincangzhidingxitong' },
            { text: '如何优化桌面推送效率', link: '/vdisk5/ruheyouhuazhuomiantuisongxiaolv' },
          ]
        },
        {
          text: '客户端与数据',
          items: [
            { text: '如何更新数据 windows客户端', link: '/vdisk5/update_windows' },
            { text: '如何更新数据 linux客户端(包含信创客户端)', link: '/vdisk5/update_linux' },
            { text: '如何识别本地缓存下载情况', link: '/vdisk5/bencunhuangxiazai' },
            { text: '网络的数据盘使用', link: '/vdisk5/wangluoshujupanshiyong' },
            { text: '如何清空数据', link: '/vdisk5/ruheqingkongshuju' },
            { text: '如何重传单个系统', link: '/vdisk5/chongchuandangexitong' },
            { text: 'SSD硬盘这么贵，硬盘空间不够怎么办', link: '/vdisk5/kongjianbugou' },
          ]
        },
        {
          text: '终端与网络',
          items: [
            { text: '如何设置终端密码，终端密码有什么用', link: '/vdisk5/zhongduanmima' },
            { text: '如何使用网络管控，进行网络访问限制', link: '/vdisk5/wangluoguankong' },
            { text: '如何查看与导出计算机的硬件配置', link: '/vdisk5/yingjianpeizhidaochu' },
            { text: '如何使用上机认证进行上机实名记录', link: '/vdisk5/shangjirenzhengshiming' },
            { text: '如何使用屏幕OCR进行桌面内容审计', link: '/vdisk5/OCRzhuomianshenji' },
          ]
        },
        {
          text: '监控与统计',
          items: [
            { text: '如何查看分组使用统计', link: '/vdisk5/fenzushiyongtongji' },
            { text: '如何查看分组内，SSD硬盘健康状态', link: '/vdisk5/fenzuneiSSDjiankang' },
          ]
        },
        {
          text: '计划任务',
          items: [
            { text: '如何使用计划任务，定时管理云桌面的计算机', link: '/vdisk5/jihuaguanliyunzhuomian' },
          ]
        },
        {
          text: '课表管理',
          items: [
            { text: '课表功能说明', link: '/vdisk5/kebiaogongnengshuoming' },
            { text: '导入课表', link: '/vdisk5/daorukebiao' },
            { text: '手动排课', link: '/vdisk5/shoudongpaike' },
          ]
        },
        {
          text: '智能运维',
          items: [
            { text: '课表联动', link: '/vdisk5/kebiaoliandong' },
            { text: '自动运维大屏', link: '/vdisk5/zidongyunweidaping' },
          ]
        },
        {
          text: '物联网管理',
          items: [
            { text: '快速管理区域', link: '/vdisk5/kuaishuguanliquyu' },
            { text: '增加监控设备', link: '/vdisk5/zengjiajiankongshebei' },
            { text: '新增门禁设备', link: '/vdisk5/xinzengmenjinshebei' },
          ]
        },
        {
          text: '微信公众号',
          items: [
            { text: '如何绑定小程序来管理云桌面', link: '/vdisk5/xiaochengxuguanliyunzhuomian' },
            { text: '如何利用第三方工具发送微信公众号通知', link: '/vdisk5/weixingongzhonghaotongzhi' },
          ]
        },
      ]
    }
  ]
}
  }
})
