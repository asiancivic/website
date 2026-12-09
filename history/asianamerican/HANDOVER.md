# ASIAN AMERICAN STORIES 网站交接

整理日期：2026 年 12 月 9 日（中国时间）

## 项目与现状

这是一个讲述纽约亚裔美国人历史的网站。原公开地址曾托管在 ChatGPT Sites。本仓库将站点合并到 Asian Civic website，路径为 `/history/asianamerican/`。

**原独立 Cloudflare 部署未完成。** 共享留言板仍是草稿；D1 库名约定为 `asian-stories-messages`，部署前需在获授权账号中确认 database id，并绑定到 Pages。

## 合并后的两个来源

- 静态页面与素材：`public/history/asianamerican/`（由原 `cloudflare-project/public` 迁入）
- 功能说明与 Worker 草稿：`history/asianamerican/`

## 尚缺与已知限制

- **留言板未上线**：Worker + D1，提交默认 `pending`，审核后才公开。缺管理后台、可靠限流、反垃圾验证。
- **纪念区 / 互助区本机草稿**：`localStorage` 私人草稿，他人不可见；与共享留言 API 不同。
- **图片和史料**：图注含部分来源；需继续逐项核查许可与语境。示意图不可当作历史照片。
- **地图和视频**：部分数据依赖外部服务；视频依赖 YouTube，可能因地区无法播放。
- **安全与隐私**：不要把密钥提交进仓库；留言中不要收集联系方式或身份信息。不得作为紧急求助渠道。

## 当前验证范围

已核对本地资源引用与留言接口草稿代码迁入本仓库。Cloudflare 远端部署与公开留言端到端流程仍需在有权限的环境中完成。
