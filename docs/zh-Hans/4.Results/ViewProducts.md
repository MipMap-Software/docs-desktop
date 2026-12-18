---
title: 查看成果
sidebar_position: 7
---

## 查看成果

点击 **查看成果** 即可跳转至 `result` 成果所在文件夹。

![](/img/cn-img/查看成果.jpg)

![](/img/cn-img/成果输出.jpg)

### 2D 成果

`2D` 文件夹存放二维重建成果：

![](/img/cn-img/企业微信截图_20260604121532.jpg)

- `dom_tiles`：正射影像图（DOM）切片成果。
- `dsm_tiles`：数字表面模型（DSM）切片成果。
- `geotiffs`：正射影像图（DOM）、数字表面模型（DSM）等成果。
- `split_dom`：正射影像图分幅成果（需开启分幅输出）。

### 3D 成果

`3D` 文件夹存放三维重建成果：

![](/img/cn-img/result3d.jpg)

#### 网格模型成果

- `model-b3dm`：`3D Tiles` 格式三维网格模型。
- `model-fbx`：`FBX` 格式三维网格模型。
- `model-glb`：`GLB` 格式三维网格模型。
- `model-obj`：`OBJ` 格式三维网格模型。
- `model-osgb`：`OSGB` 格式三维网格模型。
- `model-ply`：`PLY` 格式三维网格模型。
- `model-skp`：`SKP` 格式三维网格模型。

#### 高斯模型成果

- `model-gs-ply`：`PLY` 格式 3D 高斯泼溅模型。
- `model-gs-sog`：`SOG` 格式 3D 高斯泼溅模型。
- `model-gs-sog-tile`：`SOGTile` 格式 3D 高斯泼溅模型。
- `model-gs-splat-tile`：`SplatTile` 格式 3D 高斯泼溅模型。

#### 点云模型成果

- `point-las`：`LAS` 格式点云成果。
- `point-osgb`：`OSGB` 格式点云成果。
- `point-ply`：`PLY` 格式点云成果。
- `point-pnts`：`PNTS` 格式点云成果。

### 空三成果

`AT` 文件夹存放空三成果文件，其中 `mvs` 为原始空三成果，`mvs_undistort` 为去畸变空三成果。

![](/img/cn-img/企业微信截图_20260604123031.jpg)

### 日志文件

`logs` 文件夹存放工程日志文件。

> [!tip] 排障提示
> 若重建失败，可将 `logs` 日志发给技术支持协助定位报错原因。

![](/img/cn-img/企业微信截图_20260604123249.jpg)

### 缩略图

`thumbnail` 文件夹存放任务缩略图：

![](/img/cn-img/企业微信截图_20260604123613.jpg)

- `camera_1_residual`：相机残差分布图。
- `overlap_map`：重叠覆盖分布图。
- `rgb_thumbnail`：普通分辨率缩略图（![](/img/cn-img/image138.jpg) 采集图存放在此）。

- `rgb_thumbnail_4K`：4K 高清 DOM 缩略图。