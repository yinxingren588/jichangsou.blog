---
title: "开启代理后部分国内网站变慢或 IPv6 泄露怎么办？IPv6 冲突排查指南"
description: "国内宽带普及 IPv6 后，常导致代理规则失效或部分节点断流。教你 3 步排查并解决 IPv6 代理冲突。"
category: "防坑避雷"
tags: ["IPv6", "DNS泄露", "网络排查", "分流"]
publishedAt: 2026-11-16
featured: false
---

随着国内家庭宽带与手机 5G 默认开启 IPv6，部分用户开启代理后会遇到“网页偶尔打不开”或“ChatGPT 提示地区不支持”的问题。

## 常见原因

部分机场节点仅配置了 IPv4 落地出口，当本地浏览器优先发起 IPv6 请求且客户端未接管 IPv6 流量时，请求就会绕过代理直连或超时。

## 解决方法

1. 在 Clash Verge Rev / Mihomo 客户端中确认 `ipv6: false`（关闭内核 IPv6 解析），或确认机场明确支持双栈 IPv6。
2. 如在 Windows 上持续遇到异常，可在网络适配器属性中临时取消勾选 `Internet 协议版本 6 (TCP/IPv6)` 进行对比测试。
