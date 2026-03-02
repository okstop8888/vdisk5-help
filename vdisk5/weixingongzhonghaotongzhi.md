---
title: 如何利用第三方工具发送微信公众号通知
---

# 如何利用第三方工具发送微信公众号通知

##效果展示

![alt text](image-i0pmg1-weixingongzhonghaotongzhi-2026-03-02-17-00-19.png)

## 测试发送


![alt text](image-i0pmg1-weixingongzhonghaotongzhi-2026-03-02-17-00-02.png)


> 第三方软件，工具，可以调用这个WEB API 实现通知的效果。比如监控服务器离线什么的，可以借助AI生成工具，监测到么个值后，调用这个接口，进行微信通知。


## 定位到 控制台->其他->API-Token管理  


![alt text](image-i2pmg1-weixingongzhonghaotongzhi-2026-03-02-17-02-30.png)

## 生成一个token 并复制到  控制台->小程序管理->api消息
![alt text](image-i3pmg1-weixingongzhonghaotongzhi-2026-03-02-17-03-51.png)

>各种调用示例，参考

![alt text](image-i4pmg1-weixingongzhonghaotongzhi-2026-03-02-17-04-13.png)


调用后，会把消息发送到所有绑定此服务器的微信用户