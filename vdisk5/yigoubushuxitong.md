# 一，简介
所谓异构，就是一个桌面，可以兼容不同硬件。所带来的好处

> 1.只用更新一次，就可把所有PC的桌面更新
>
> 2.所有桌面是统一的，计算机更通用，灵活排班，排课
>
> 3.<font style="color:#E4495B;">每次传完系统，通过此种模式，对系统进行自动检查，如果流程跑不通，那么桌面就是有问题的。这个相当于对桌面，进行了一次使用检查，自动检查每一个桌面</font>
>

# 二，所涉功能
> 1.学习模式
>
> 2.维护通道
>

# 三,所需资源
资源下载位置  [https://pan.baidu.com/s/1gjiMsCMXekC-X54ksOMt9w?pwd=1111](https://pan.baidu.com/s/1gjiMsCMXekC-X54ksOMt9w?pwd=1111) 提取码: 1111



> 1.自动网卡驱动安装包  NicCard
>
> 2.驱动工具包 <font style="color:rgb(48, 49, 51);background-color:rgb(245, 246, 250);">Drvceo_XXX</font>
>
> <font style="color:rgb(48, 49, 51);background-color:rgb(245, 246, 250);">3.维护通道文件  </font>
>

以上资源都在网盘中

# 四,开始实施
## 1.正常已经下载，并正常启动的电脑，做为模板机使用(今后，尽量使用<font style="color:#DF2A3F;">这个配置计算机更新系统</font>) 进入更新模式
![alt text](image-57.png)

## 2.将NicCard解开，放在 c:\tools目录下  并在  nicCard.exe 上 右键，创建快捷方式，创建一个快捷方式  。把这个快捷方式 复制到  C:\Users\Administrator\AppData\Roaming\Microsoft\Windows\Start Menu\Programs\Startup 目录下   注意计算机用户名


也可直接  windows + R 键   输入  shell:startup  打开  开机自动运行目录



![alt text](image-58.png)

> 这个步骤是，适配的计算机，如果没有网卡驱动，无法链接服务器，无法执行策略  这个工具的作用是，启动后，如果发现没有网卡驱动，就使用自带的戏动，尝试驱动计算机网卡和USB设备
>



## 3.将<font style="color:rgb(48, 49, 51);background-color:rgb(245, 246, 250);">Drvceo_XXX</font>解开，放在 c:\tools目录下  
![alt text](image-59.png)



> <font style="color:#DF2A3F;">1。注意目录结构   不要做成  C:\tools\Drvceo_Win10x64_2024\Drvceo_Win10x64_2024 这样的了</font>
>
> <font style="color:#DF2A3F;">2。到这里，客户端准备完毕，确认更新，下发数据到其他计算机</font>
>

<font style="color:#DF2A3F;"></font>

## 4.开启学习模式


桌面管理->智能学习->学习配置

![alt text](image-60.png)

> 1.开启自动学习勾选上
>
> 2.学习次数选为2  每次重启减少一次，直到0  到0后，会变成还原模式，并保留学习数据
>





## 5.开启维护通道
桌面管理->维护通道->模板

![alt text](image-61.png)

> 新建一个模板，并把刚刚下载的  还原模式 学习模式  读写模式 的压缩文件上传
>



## 6.开启计算机的维护通道
桌面管理->维护通道->模板

![alt text](image-62.png)



![alt text](image-63.png)



## 7.完毕
> <font style="color:#ECAA04;">1.此时，就可以实现自动部署驱动和自动检查桌面是否正常</font>
>
> <font style="color:#ECAA04;">2.如果这个功能，是桌面下发完成后，才开启的，可以点击  学习模式->强制开启   可以强制学习一次</font>
>





