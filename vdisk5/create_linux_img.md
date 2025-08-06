<!--
 * @Author: okstop okstop.sh@gmail.com
 * @Date: 2025-08-06 13:08:22
 * @LastEditors: okstop okstop.sh@gmail.com
 * @LastEditTime: 2025-08-06 14:16:53
 * @FilePath: \book\vdisk5\Create_linux_img.md
 * @Description: 
-->
## 1) 正常安装操作系统
## 2) 进入到ROM
1.如服务器和客户端，在同一个局域网，直接网络启动进入

2.如果服务器和客户端，不在同一个局域网，可以使用U盘引导到ROM

![alt text](image-34.png)

> <font style="color:#DF2A3F;">1.不同的架构的Linux，提供了单独的initrd引导组件和模块  在C:\Program Files\vDisk Server\linux 目录下</font>
>
> <font style="color:#DF2A3F;">2.先区分不同的架构，选择不同的引导文件在进行制作</font>
>



## 3) alt+f12 打开命令行控制台
1.输入 /newvhd/scripts/diskless_upload.sh 打开制作脚本

![alt text](image-35.png)

![alt text](image-36.png)

> 根据命令行向导，输入必要信息
>

## 4) 完成
![alt text](image-37.png)

> 1.上传完毕后，推送桌面和windows过程一样
>

