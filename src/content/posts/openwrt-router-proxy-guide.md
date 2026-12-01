---
title: "OpenWrt 软路由科学上网入门：OpenClash 与 PassWall 怎么选？"
description: "想让家里的电视、Apple TV、游戏机和手机全家设备免装客户端？对比 OpenWrt 上常用的 OpenClash 与 PassWall。"
category: "客户端教程"
tags: ["OpenWrt", "软路由", "OpenClash", "PassWall"]
publishedAt: 2026-11-19
featured: false
---

如果你家里有 **Apple TV、PS5/Switch 游戏机或智能电视**，在路由器层面配置代理是最一劳永逸的方案。

## OpenClash vs PassWall

- **OpenClash**：基于 Clash/Mihomo 内核，直接兼容机场提供的 Clash 订阅链接，分流规则生态最丰富，适合习惯桌面端 Clash 逻辑的用户。
- **PassWall / PassWall2**：界面直观、对弱性能硬路由相对友好，支持多订阅聚合与节点故障转移。

## 路由器使用机场的注意事项

1. 确保所选机场支持 **不限设备数** 或 **足够多的在线设备数**（如 [隐形人](/reviews/yinxingren/)、[灵猫](/reviews/civet/) 等不限设备数机场）。
2. 软路由内存建议在 512MB 以上（运行 OpenClash + GeoSite 规则数据库时更充裕）。
