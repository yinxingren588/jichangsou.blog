---
title: "Windows 电脑科学上网教程：Clash Verge Rev 安装与 TUN 模式详解"
description: "专为 Windows 10/11 用户准备的 Clash Verge Rev 入门教程，涵盖订阅导入、系统代理开启与终端加速 TUN 模式设置。"
category: "客户端教程"
tags: ["Windows", "Clash Verge Rev", "TUN模式", "教程"]
publishedAt: 2026-11-26
featured: false
---

在 Windows 10 / 11 平台上，**Clash Verge Rev** 是目前体验最稳定、界面最清爽的开源代理客户端之一。

## 快速配置 3 步走

1. **导入订阅**：登录你在 [机场榜单](/rankings/) 中选择的机场后台，复制 Clash 订阅链接，在 Clash Verge Rev 的“订阅”页粘贴并点击导入。
2. **选择节点**：在“代理”页选择**规则模式（Rule）**，并在主力节点组中挑选延迟较低的香港、日本或新加坡节点。
3. **开启代理**：进入“设置”，打开 **系统代理（System Proxy）** 即可正常浏览网页。

## 什么时候需要开启 TUN 模式？

如果你需要让 **CMD / PowerShell 终端、Git、Python pip、Docker 或游戏客户端** 也走代理，单靠系统代理是不够的，此时只需安装服务模式并开启 **TUN 模式**（虚拟网卡模式）即可接管全局流量。
