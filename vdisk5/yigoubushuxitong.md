# 兼容异构(BIOS/EFI) 多配置的桌面如何创建创建

## 1）制作兼容efi/bios启动的镜像（仅限win10以上）

#### 1，制作系统时，选择BIOS模式，对系统进行安装，磁盘格式为BIOS MBR启动模式

#### 2，正常安装客户端，并上传系统至服务器

#### 3，在服务器上，双击这个刚刚上传的VHD文件，挂载出来
![alt text](image-i52amg1-yigoubushuxitong-2026-03-02-08-52-12.png)

#### 4，打开磁盘管理器  diskmgmt.msc
![alt text](image-i53amg1-yigoubushuxitong-2026-03-02-08-53-33.png)

#### 5，在磁盘管理器的虚拟磁盘上右键 新建一个fat32 1G的分区

![alt text](image-i55amg1-yigoubushuxitong-2026-03-02-08-55-49.png)

> 一定要是fat32分区格式
>

### 6， 在创建的新分区上 写入启动文件
![alt text](image-i58amg1-yigoubushuxitong-2026-03-02-08-58-05.png)

>  使用bcdboot命令
>

### 7， 复制驱动文件到  tools目录

![alt text](image-i14amg1-yigoubushuxitong-2026-03-02-09-14-15.png)

### 8，此时可以卸载虚拟磁盘

![alt text](image-i15amg1-yigoubushuxitong-2026-03-02-09-15-30.png)

### 9，在数据库中修改平台类型为4 兼容双启动磁盘


![alt text](image-i18amg1-yigoubushuxitong-2026-03-02-09-18-34.png)

### 10，删除磁盘后，重新加进来即可

![alt text](image-i19amg1-yigoubushuxitong-2026-03-02-09-19-41.png)


