---
title: 欢迎使用 MipMap Desktop
sidebar_position: 1
slug: /
pageClass: page-home
---

<div class="hero">
<div class="hero-copy">

## 欢迎使用 <span class="hero-brand">MipMap Desktop</span>

**专业、高效的二三维重建软件**

将无人机航拍、全景视频、激光雷达采集到的照片、视频和点云数据，自动重建成可测量、可漫游浏览、可分享的二维地图与三维实景模型。

</div>
<figure class="hero-visual">

![](/img/cn-img/gs.webp)

</figure>
</div>


<div class="msec">
<div class="msec-hd">

### 初次使用

<span class="mhint">点击卡片直达教程详情</span>

</div>
<div class="mcard m1card">
<div class="m1grid">
<a class="m1step" href="./1.FirstUse/SoftwareInstallation">
<span class="m1ico"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
<span class="m1txt"><em>STEP 01</em><b>软件安装</b></span>
<span class="m1go"><svg viewBox="0 0 24 24"><path d="M5 12h14"/><polyline points="12 5 19 12 12 19"/></svg></span>
</a>
<a class="m1step" href="./1.FirstUse/AccountRegistrationAndLogin">
<span class="m1ico"><svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg></span>
<span class="m1txt"><em>STEP 02</em><b>注册账号与登录</b></span>
<span class="m1go"><svg viewBox="0 0 24 24"><path d="M5 12h14"/><polyline points="12 5 19 12 12 19"/></svg></span>
</a>
<a class="m1step" href="./1.FirstUse/PreUsePreparation">
<span class="m1ico"><svg viewBox="0 0 24 24"><path d="M2.6 17.4A2 2 0 0 0 2 18.8V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.2a2 2 0 0 0 1.4-.6l.8-.8a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".6"/></svg></span>
<span class="m1txt"><em>STEP 03</em><b>申请试用</b></span>
<span class="m1go"><svg viewBox="0 0 24 24"><path d="M5 12h14"/><polyline points="12 5 19 12 12 19"/></svg></span>
</a>
<a class="m1step" href="./2.InterfaceIntroduction/Settings">
<span class="m1ico"><svg viewBox="0 0 24 24"><path d="M10 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.7.9l.8 1.2a2 2 0 0 0 1.7.9H20a2 2 0 0 1 2 2v2"/><circle cx="17" cy="17" r="3"/><path d="M17 12.6v1.4M17 20v1.4M21.4 17h-1.4M14 17h-1.4"/></svg></span>
<span class="m1txt"><em>STEP 04</em><b>修改工作目录</b></span>
<span class="m1go"><svg viewBox="0 0 24 24"><path d="M5 12h14"/><polyline points="12 5 19 12 12 19"/></svg></span>
</a>
</div>
</div>
</div>

<div class="msec">
<div class="msec-hd">

### 重建工作流

<span class="mhint"><svg class="mleg" viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="5" fill="#0ea5e9"/></svg>可见光影像<svg class="mleg" viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="5" fill="#6366f1"/></svg>激光雷达点云</span>

</div>
<div class="mcard m2card">
<div class="m2wrap" id="wfCanvas">
<svg id="wfSvgOverlay" class="m2overlay" aria-hidden="true"></svg>
<div class="m2tracks">
<div class="m2track opt">
<a class="m2node src" id="node-opt-src" data-track="optical" href="./3.ReconstructionWorkflow/VisiblelightFastReconstruction">
<span class="m2lab"><svg viewBox="0 0 24 24"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>光学影像数据源</span>
<b>无人机 · 全景相机 · 相机 · 手机数据</b>
</a>
<a class="m2node" id="node-opt-imp" data-track="optical" href="./3.ReconstructionWorkflow/VisiblelightDataImport">
<span class="m2in"><svg viewBox="0 0 24 24"><path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>新建可见光工程，导入数据</span>
</a>
</div>
<div class="m2track lid">
<a class="m2node src" id="node-lid-src" data-track="lidar" href="./3.ReconstructionWorkflow/SupportedDevices">
<span class="m2lab"><svg viewBox="0 0 24 24"><path d="M19.07 4.93A10 10 0 1 0 6.99 3.34"/><path d="M4 6h.01"/><path d="M2.29 9.62A10 10 0 1 0 21.31 8.35"/><path d="M16.24 7.76A6 6 0 1 0 8.23 16.67"/><path d="M12 18h.01"/><path d="M17.99 11.66A6 6 0 0 1 12 18"/></svg>点云采集数据源</span>
<b>手持激光雷达 · 空地融合 · 多站激光雷达融合</b>
</a>
<a class="m2node" id="node-lid-imp" data-track="lidar" href="./3.ReconstructionWorkflow/LidarDataImport">
<span class="m2in"><svg viewBox="0 0 24 24"><path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>新建激光雷达工程，导入数据</span>
</a>
</div>
</div>
<div class="m2trunk">
<a class="m2node dashb" id="node-settings" data-track="shared" href="./3.ReconstructionWorkflow/ReconstructionSeting"><span class="mpill">可选</span><b><svg class="m2icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 6h4m4 0h10M3 12h11m4 0h3M3 18h4m4 0h10M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M11 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0"/></svg>重建设置（重建质量、AI 遮罩）</b></a>
<div class="m2brcol">
<div class="m2node dashc nolink" id="node-at" data-track="shared"><span class="mpill">可选</span><span><svg class="m2icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M14 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M7 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M21 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0M5.8 16l5.3-9M18.2 16l-5.3-9M7 18h10"/></svg>开始空三</span></div>
<div class="m2grp" id="node-at-group" data-track="shared">
<span class="mpill">可选</span>
<div class="m2minis">
<a class="m2mini only-opt" href="./3.ReconstructionWorkflow/AerialTriangulationSeting"><b><svg class="m2icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M2 12h5m10 0h5M12 2v5m0 10v5m0-10h.1"/></svg>设置像控点</b><span class="mtag">仅可见光工程有该功能</span></a>
<a class="m2mini" href="./3.ReconstructionWorkflow/AerotriangulationEdit"><b><svg class="m2icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M14 5l5 5M4 15L16 3q1-1 2 0l3 3q1 1 0 2L9 20l-6 1Z"/></svg>编辑空三</b></a>
<a class="m2mini" href="./3.ReconstructionWorkflow/ReconstructionSeting#感兴趣区域-分块"><b><svg class="m2icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 2v17h17M2 5h17v17M9 15l6-6"/></svg>设置范围 ROI</b></a>
</div>
</div>
</div>
<a class="m2node out" id="node-output" data-track="shared" href="./3.ReconstructionWorkflow/SelectProducts">
<b><svg class="m2icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M2 7l10-5 10 5-10 5zM2 12l10 5 10-5m-20 5 10 5 10-5"/></svg>选择需要的成果类型与坐标系</b>
<span class="m2chips"><i>二维地图</i><i>纹理模型</i><i>高斯泼溅</i></span>
</a>
<div class="m2ctaw"><div class="m2cta nolink" id="node-submit" data-track="shared"><svg viewBox="0 0 24 24" class="fill"><polygon points="6 3 20 12 6 21 6 3"/></svg>开始重建</div></div>
</div>
</div>
</div>
</div>

<div class="msec">
<div class="msec-hd">

### 成果管理与应用

<span class="mhint">点击卡片直达教程详情</span>

</div>
<div class="m3grid">
<div class="m3card">
<div class="m3hd"><svg class="m3art" viewBox="0 0 120 84" aria-hidden="true"><path fill="currentColor" opacity=".13" d="M6 53 60 27 114 53 60 81Z"/><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><g transform="translate(41 27) scale(0.95)"><path fill="currentColor" d="M0 0 20-11 40 0V23L20 34 0 23Z"/><path fill="white" opacity=".66" d="M0 0 20-11 40 0 20 11Z"/><path fill="white" opacity=".28" d="M0 0 20 11V34L0 23Z"/></g><path d="M24 40v-9l12-6m48 0 12 6v9M24 50v6l12 6m48 0 12-6v-6" /></g></svg><b>成果编辑</b></div>
<div class="m3items">
<a class="m3item" href="./4.Results/Calibrate">尺度、地面标定</a>
<a class="m3item" href="./4.Results/CropResults">成果裁切</a>
<a class="m3item" href="./4.Results/ExportResults">成果导出</a>
</div>
</div>
<div class="m3card">
<div class="m3hd"><svg class="m3art" viewBox="0 0 120 84" aria-hidden="true"><path fill="currentColor" opacity=".13" d="M6 53 60 27 114 53 60 81Z"/><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><g transform="translate(39 26) scale(1.04)"><path fill="currentColor" d="M0 0 20-11 40 0V23L20 34 0 23Z"/><path fill="white" opacity=".66" d="M0 0 20-11 40 0 20 11Z"/><path fill="white" opacity=".28" d="M0 0 20 11V34L0 23Z"/></g><path d="M25 30Q1 62 65 45T93 21"/><circle cx="88" cy="36" r="3" fill="currentColor"/></g></svg><b>成果浏览</b></div>
<div class="m3items">
<a class="m3item" href="./4.Results/ViewResult">成果浏览</a>
<a class="m3item" href="./4.Results/ViewProducts">查看成果</a>
<a class="m3item" href="./4.Results/ViewReport">查看报告</a>
<a class="m3item" href="./4.Results/ViewResult#gs-漫游">高斯行走</a>
</div>
</div>
<div class="m3card">
<div class="m3hd"><svg class="m3art" viewBox="0 0 120 84" aria-hidden="true"><path fill="currentColor" opacity=".13" d="M6 53 60 27 114 53 60 81Z"/><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path fill="currentColor" d="M42 51C22 47 30 23 44 25C50 4 80 10 80 29C99 29 99 51 82 51Z"/><path stroke="white" stroke-width="3" d="M61 48V25m-9 9 9-9 9 9"/></g></svg><b>成果交付、协同</b></div>
<div class="m3items">
<a class="m3item" href="./6.Cloud/ProjectUpload">上传至云空间</a>
<a class="m3item" href="./6.Cloud/ShareResults">成果分享</a>
<a class="m3item" href="./6.Cloud/MultiDeviceProjectMigration">项目迁移</a>
</div>
</div>
<div class="m3card">
<div class="m3hd"><svg class="m3art" viewBox="0 0 120 84" aria-hidden="true"><path fill="currentColor" opacity=".13" d="M6 53 60 27 114 53 60 81Z"/><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path fill="currentColor" opacity=".28" d="M25 47 49 21 67 36 81 14 97 45 62 60Z"/><path d="M25 47 49 21 67 36 81 14 97 45 62 60Z M49 21 62 60 67 36 97 45 M25 47 67 36"/><circle fill="white" cx="25" cy="47" r="3"/><circle fill="white" cx="49" cy="21" r="3"/><circle fill="white" cx="67" cy="36" r="3"/><circle fill="white" cx="81" cy="14" r="3"/><circle fill="white" cx="97" cy="45" r="3"/><circle fill="white" cx="62" cy="60" r="3"/></g></svg><b>成果分析</b></div>
<div class="m3items">
<a class="m3item" href="./5.Mark&Measure/PointMeasure">点线面体测量</a>
<a class="m3item" href="./5.Mark&Measure/ExportAnnotations">导出标注</a>
<a class="m3item" href="./4.Results/Overlay">导入覆盖物</a>
</div>
</div>
<div class="m3card">
<div class="m3hd"><svg class="m3art" viewBox="0 0 120 84" aria-hidden="true"><path fill="currentColor" opacity=".13" d="M6 53 60 27 114 53 60 81Z"/><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path fill="currentColor" opacity=".3" d="M31 21 70 10V46L31 57Z"/><path fill="currentColor" d="M44 29 83 18V54L44 65Z"/><circle cx="77" cy="47" r="16" fill="white"/><path d="M77 37V48L84 52"/></g></svg><b>时序任务</b></div>
<div class="m3items">
<a class="m3item" href="./7.ScheduledTasks/ScheduledTaskManagement">时序任务管理</a>
<a class="m3item" href="./7.ScheduledTasks/Dual-screenComparison">双屏对比</a>
</div>
</div>
<div class="m3card">
<div class="m3hd"><svg class="m3art" viewBox="0 0 120 84" aria-hidden="true"><path fill="currentColor" opacity=".13" d="M6 53 60 27 114 53 60 81Z"/><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><g transform="translate(30 40) scale(0.73)"><path fill="currentColor" d="M0 0 20-11 40 0V23L20 34 0 23Z"/><path fill="white" opacity=".66" d="M0 0 20-11 40 0 20 11Z"/><path fill="white" opacity=".28" d="M0 0 20 11V34L0 23Z"/></g><g transform="translate(61 40) scale(0.73)"><path fill="currentColor" d="M0 0 20-11 40 0V23L20 34 0 23Z"/><path fill="white" opacity=".66" d="M0 0 20-11 40 0 20 11Z"/><path fill="white" opacity=".28" d="M0 0 20 11V34L0 23Z"/></g><g transform="translate(46 17) scale(0.73)"><path fill="currentColor" d="M0 0 20-11 40 0V23L20 34 0 23Z"/><path fill="white" opacity=".66" d="M0 0 20-11 40 0 20 11Z"/><path fill="white" opacity=".28" d="M0 0 20 11V34L0 23Z"/></g></g></svg><b>成果应用</b></div>
<div class="m3items">
<a class="m3item" href="https://docs.mipmap3d.com/guide/zh-Hans/3D-MODEL-APPLICATION/Blender">Blender</a>
<a class="m3item" href="https://docs.mipmap3d.com/guide/zh-Hans/3D-MODEL-APPLICATION/SuperSplat">SuperSplat</a>
</div>
</div>
</div>
</div>

