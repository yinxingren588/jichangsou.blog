---
title: "iOS Shadowrocket（小火箭）完整配置教程：从订阅导入到分流规则"
description: "手把手教你在 iPhone / iPad 上使用 Shadowrocket 导入机场订阅、开启自动测速与流媒体分流。"
category: "客户端教程"
tags: ["Shadowrocket", "小火箭", "iOS", "教程"]
publishedAt: 2026-11-18
featured: false
---

**Shadowrocket（俗称小火箭）** 是 iOS 与 iPadOS 平台上最轻量、稳定性极高的代理客户端之一。

## 快速上手步骤

1. **准备外区 Apple ID**：在 App Store 登录美区、港区或日区账号搜索下载 `Shadowrocket`（一次性付费软件，切勿使用来历不明的共享账号绑定 iCloud）。
2. **复制订阅链接**：登录你购买的机场官网（可在 [机场榜单](/rankings/) 中选择），点击“复制 Shadowrocket 订阅”。
3. **导入配置**：打开 Shadowrocket → 右上角 `+` 号 → 类型选择 `Subscribe` → 粘贴 URL 并保存。
4. **开启连接**：在首页选择一个延迟较低的节点（如香港/日本/新加坡），打开顶部开关即可。

## 进阶实用技巧

- **开启连通性测试**：在设置中把延迟测试方式改为 `CONNECT` 或 `URL` 测试，数值更贴近真实网页打开速度。
- **规则分流**：默认使用 `配置（Config）` 模式，国内网站直连、海外网站走代理，既省流量又不影响微信/支付宝速度。
