---
title: 增加监控设备
---

# 增加监控设备

## 控制台->物联管理->增加监控

![alt text](image-i16pmg1-zengjiajiankongshebei-2026-03-02-20-16-12.png)


## 新增监控


![alt text](image-i16pmg1-zengjiajiankongshebei-2026-03-02-20-16-50.png)

> 摄像头名称：用于标识的监控名称
>
> rtsp地址：参考文章下表，常见的监控的RTSP地址 如果码流太高，就用小码流通道，如4K以上  会导致服务器解码压力大，影响桌面使用。也会导致AI监测压力倍增
>
> 所属分组: 监控所在分组，与云桌面同组  不要选在了主节点，要选子节点 。小程序使用主节点，进行分组过滤
>
> 其他为可选项



**常见的监控 RTSP 地址**

| 品牌/类型 | RTSP 地址格式示例 | 说明 |
| --- | --- | --- |
| 海康威视 (Hikvision) | `rtsp://用户名:密码@IP:554/Streaming/Channels/101` | 主码流 101，子码流 102；可改为 201、202 等为其他通道 |
| 大华 (Dahua) | `rtsp://用户名:密码@IP:554/cam/realmonitor?channel=1&subtype=0` | subtype=0 主码流，subtype=1 子码流；channel 为通道号 |
| 宇视 (Uniview) | `rtsp://用户名:密码@IP:554/video1` | video1 为通道 1，video2 为通道 2 |
| 华为 (Huawei) | `rtsp://用户名:密码@IP:554/Streaming/Channels/101` | 与海康类似，通道号 101、102… |
| 萤石 (EZVIZ) | `rtsp://用户名:密码@IP:554/h264/ch1/main/av_stream` | ch1 为通道 1，子码流多为 sub/av_stream |
| 通用/ONVIF | `rtsp://用户名:密码@IP:554/stream1` 或 `rtsp://IP:554/Streaming/Channels/101` | 不同型号需查阅设备说明书或 ONVIF 探测 |

> 表中 IP、用户名、密码需替换为实际设备地址与登录信息；554 为 RTSP 默认端口，若设备修改过端口需一并修改。
>
> 可以先使用 VLC media player 这个工具进行地址测试，使用VLC media player 打开网络串流 功能，先进行测试，测试完成后，在把正确的URL填入控制台。操作完成后，点击测试，看下效果


VLC media player  下载

链接: https://pan.baidu.com/s/1bnDhiyUN24HDZfYXgKin1w 提取码: j7bb

