---
title: "macOS 苹果电脑机场客户端推荐：Clash Verge Rev 与 Mihomo Party 配置教程"
description: "针对 Mac (Apple Silicon M1/M2/M3/M4 与 Intel) 用户，整理安全可靠的开源代理客户端与快速导入订阅方法。"
category: "客户端教程"
tags: ["macOS", "Clash Verge Rev", "Mihomo Party", "客户端"]
publishedAt: 2026-11-23
featured: false
---

在 macOS 上使用机场订阅，建议优先选择基于开源 Mihomo 内核、持续维护的桌面客户端。

## 主流推荐客户端

1. **Clash Verge Rev**：界面现代、资源占用低，支持 Apple Silicon 原生运行，规则分流与 TUN 模式完善。
2. **Mihomo Party**：开箱即用体验好，内置常用覆写模板，适合不想折腾复杂 YAML 配置文件的用户。
3. **Stash / Surge（付费进阶）**：如果你同时拥有 iPhone 与 Mac 且追求极致的规则控制，可以考虑。

## macOS 导入订阅 3 步走

1. 在机场官网后台复制 **Clash 订阅链接**。
2. 打开 Clash Verge Rev → 左侧 **订阅（Profiles）** → 粘贴链接并点击导入。
3. 切换到 **设置（Settings）** → 开启 **系统代理（System Proxy）**；如需让终端 `git` / `curl` / `brew` 也走代理，可同时开启 **TUN 模式**。
