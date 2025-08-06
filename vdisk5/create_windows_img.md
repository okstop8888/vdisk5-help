<!--
 * @Author: okstop okstop.sh@gmail.com
 * @Date: 2025-08-06 13:05:46
 * @LastEditors: okstop okstop.sh@gmail.com
 * @LastEditTime: 2025-08-06 14:14:19
 * @FilePath: \book\vdisk5\Create_windows_img.md
 * @Description: 
-->
## 1) 安装客户端
![alt text](image-28.png)



>全部静默安装



## 2) 进入到ROM
> 1.如服务器和客户端，在同一个局域网，直接网络启动进入
>
> 2.如果服务器和客户端，不在同一个局域网，可以使用U盘引导到ROM
>



![alt text](image-29.png)



## 3) 按下F3进入上传


![alt text](image-30.png)

> <font style="color:#DF2A3F;">1.下发过缓存的计算机，不要直接安装系统，需要清空磁盘标记后，然后在分区，安装系统  </font>
>
> <font style="color:#DF2A3F;">2.清除磁盘标记方法 : PE下，使用Diskgenius 工具->清除扇区数据   清空5分钟就够，数据标记都在前1G）</font>
>

## 4) 应用刚刚上传的系统到计算机
桌面池->虚拟磁盘列表->刚刚上传成功的镜像->应用到分组

![alt text](image-31.png)



## 5) 挂载到指定的计算机分组
桌面池->桌面模板->刚刚新建的桌面模板->挂载

![alt text](image-32.png)



## 6) 推送到计算机
桌面管理->下发桌面->链式下发

![alt text](image-33.png)



## 7) 下载完成后，重启计算机即可
> <font style="color:#DF2A3F;">1.未下载完成前，会自动隐藏这个系统</font>
>

