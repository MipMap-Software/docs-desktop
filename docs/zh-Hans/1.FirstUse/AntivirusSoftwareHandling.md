---
title: 杀毒软件处理
sidebar_position: 4
---

## 杀毒软件处理

部分杀毒软件（如 360 安全卫士、360 杀毒）可能因软件加密机制产生误报，拦截安装或隔离核心文件，导致点击重建后立即失败。从官方渠道 https://www.mipmap3d.com/download 下载的安装包可放心使用。

出现误报时，可通过以下两种方式处理：

---

### 恢复隔离文件

1. 打开 360 安全卫士，进入 **木马查杀 → 恢复区**。

![](/img/cn-img/image13.jpg)

2. 在 **可恢复区** 和 **已阻止区** 中查找名称包含 `mipmap` 的文件（例如 `mipmap_desktop.exe`、`mipmap_engine.dll`）。
3. 勾选目标文件，点击 **恢复所选**。

![](/img/cn-img/image14.jpg)

---

### 将软件安装目录加入信任区

1. 打开 360 安全卫士，进入 **木马查杀 → 信任区**。

![](/img/cn-img/image15.jpg)

2. 在 **已信任区** 页面点击 **添加目录**。

![](/img/cn-img/image16.jpg)

3. 选择 MipMap Desktop 安装目录（默认路径为 `C:\Program Files\MipMap\MipMapDesktop`），点击 **确定**。

![](/img/cn-img/image17.jpg)