<!--
 * @Author: okstop okstop.sh@gmail.com
 * @Date: 2025-08-06 13:12:37
 * @LastEditors: okstop okstop.sh@gmail.com
 * @LastEditTime: 2025-08-06 14:18:20
 * @FilePath: \book\vdisk5\update_windows.md
 * @Description: 
-->
## 1) 客户端上右键，系统设置
![alt text](image-38.png)

## 2) 选择更新桌面
![alt text](image-39.png)

## 3) 输入控制台用户名，密码
![alt text](image-40.png)

## 4) 选择要更新的内容
![alt text](image-41.png)

> 更新系统盘，往往指的是C盘。如果指定了数据磁盘，此时可以同时选择 “更新数据磁盘”
>
> <font style="color:#DF2A3F;">本地桌面版本与服务器版本一致时，才可开启，如不一致，直接跳转到第8步，先更新本地数据</font>
>
> <font style="color:#DF2A3F;">一个镜像，只允许一台计算机开启，如果冲突，放弃原计算机数据，可以定位到  桌面池->镜像列表->编辑->强制解锁</font>
>

## 5) 此时，可以进行系统操作
![alt text](image-42.png)

> 更新完成后，先重启计算机，验证更新内容是否达到要求。完成验证后，点击确认更新，关闭更新操作
>
> <font style="color:#DF2A3F;">如果想放弃此次操作，点击取消更新</font>
>

## 6) 合并本地与服务器上的数据
![alt text](image-43.png)

## 7) 合度完成
![alt text](image-44.png)

## 8) 推送更新
![alt text](image-45.png)



## 9) 推送完成后，重启计算机


![alt text](image-46.png)

> 1。<font style="color:#DF2A3F;">进行桌面推送时，网络速率不一致的计算机，会进行自动分组传输 由于服务器宽带有限，可能会提示 io忙的现象，这是正常现象 当上一个资源传输完成后，这个任务会自动开启</font>
>
> 2。<font style="color:#DF2A3F;">传输过程中，如果传输过程中止，关机等操作，导致传输没有完成 。这个桌面会自动隐藏，等下次开机，传输完成后，会自动开启(此时由于数据传输没有完成，重启极易导致启动失败，如果启动失败，会造成极大维护量。对此，现在改为此种模式)  这不是系统丢失 这不是系统丢失 这不是系统丢失！！！</font>
>
> 3。<font style="color:#DF2A3F;">对于没有完成传输的计算机，会默认进入其他的系统，并自动完成下载，当无系统可进入时，会默认进入ROM。此时，仍然可以通过控制台，完成桌面传输</font>
>
> 
>



## 10) 注意事项
![alt text](image-i45amg1-update_windows-2026-03-02-08-45-38.png)

> <font style="color:#DF2A3F;">如更新失败，导致无法启动。在启动菜单上，直接按 Ctrl+X键，强制清空更新的内容</font>
>
> <font style="color:#DF2A3F;">如单纯想取消此次安装的数据，重新开始，也可以在倒计时，按下 Ctrl+X键，重置更新的内容</font>
>
> <font style="color:#DF2A3F;"></font>
>







