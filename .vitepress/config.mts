/*
 * @Author: okstop okstop.sh@gmail.com
 * @Date: 2025-08-06 08:55:04
 * @LastEditors: okstop okstop.sh@gmail.com
 * @LastEditTime: 2025-08-06 14:35:51
 * @FilePath: \book\.vitepress\config.mts
 * @Description: 
 */

import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "vDisk 用户手册",
  description: "vDisk 云桌面管理平台的用户手册",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
   outline: [1, 2], // 默认就是这个，表示展示 ## 和 ### 的标题
   outlineTitle: '章节导航', // ← 修改这里

   sidebar: {
  '/vdisk5/': [
    {
      text: 'vDisk5 用户手册',
      items: [
        { text: '快速部署', link: '/vdisk5/quick-Installation' },
        {
          text: '维护手册',
          items: [
            { text: '制作镜像 windows', link: '/vdisk5/create_windows_img' },
            { text: '制作镜像 linux 信创等', link: '/vdisk5/create_linux_img' },
            { text: '如何更新数据 windows客户端', link: '/vdisk5/update_windows' },
            { text: '如何更新数据 linux客户端(包含信创客户端)', link: '/vdisk5/update_linux' },
            { text: '如何制作启动U盘', link: '/vdisk5/zhizuoqidongUpan' },
            { text: '如何异构部署系统', link: '/vdisk5/yigoubushuxitong' },
            { text: '增加/删除(挂载)桌面', link: '/vdisk5/zengjiashanchuguazaizhuomian' },
            { text: '如何修改访问模式', link: '/vdisk5/ruhexiugaifangwenmoshi' },
            { text: '如何使用开机选单', link: '/vdisk5/shiyongkaijixuandan' },
            { text: '如何隐藏指定系统', link: '/vdisk5/yincangzhidingxitong' },
            { text: '如何清空数据', link: '/vdisk5/ruheqingkongshuju' },
            { text: '如何优化桌面推送效率', link: '/vdisk5/ruheyouhuazhuomiantuisongxiaolv' },
          ]
        },
      ]
    }
  ]
}
  }
})
