---
title: Antivirus Troubleshooting
sidebar_position: 4
---

## Antivirus Troubleshooting

Antivirus software can sometimes flag MipMap Desktop files by mistake. If installation stops or reconstruction fails immediately, check whether your antivirus software has blocked or quarantined a file.

Use the [official download page](https://www.mipmap3d.com/download). Only restore files or add exclusions after confirming that the alert is a false positive. If you are unsure, contact your IT administrator or MipMap support.

The screenshots below show the Chinese interface of 360 Security Guard.

### Restore Quarantined Files

1. Open **Trojan Scan (木马查杀) → Recovery (恢复区)**.

![](/img/cn-img/image13.jpg)

2. Check the **Recoverable (可恢复区)** and **Blocked (已阻止区)** lists for the affected files, such as `mipmap_desktop.exe` or `mipmap_engine.dll`.
3. Select the verified files and click **Restore Selected (恢复所选)**.

![](/img/cn-img/image14.jpg)

### Add the Installation Folder to the Trusted List

1. Open **Trojan Scan (木马查杀) → Trusted Zone (信任区)**.

![](/img/cn-img/image15.jpg)

2. Under **Trusted Items (已信任区)**, click **Add Folder (添加目录)**.

![](/img/cn-img/image16.jpg)

3. Select the MipMap Desktop installation folder and click **OK (确定)**. The default location is `C:\Program Files\MipMap\MipMapDesktop`.

![](/img/cn-img/image17.jpg)
