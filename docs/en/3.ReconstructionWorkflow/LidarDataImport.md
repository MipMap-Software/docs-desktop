---
title: LiDAR Data Import
sidebar_position: 4
---

## LiDAR Data Import

![](/img/en-img/importlas3.jpg)

---

### Import Single-Station LiDAR Data

Click Import LiDAR Data to open the LiDAR data import dialog box.

![](/img/en-img/importlidar.jpg)

#### 1. Import Point Cloud

- **Point Cloud** : Select point-cloud files to import into the current task.

- **Folder** : Select a target folder to import all point-cloud files inside it into the current task.

#### 2. Import Images

- **Images** : Select image files to import into the current task.

- **Folder** : Select a target folder to import all images inside it into the current task.

![](/img/en-img/camandpos.jpg)

#### 3. Edit Cameras

Click Edit Cameras. Select camera parameters for your device model from the database, or import an OPT file.

#### 4. Import POS

Click Import POS File and import the solved camera POS file for this station.

#### 5. Add High-Detail Photos

Skip this step if no supplementary-photos data is available.

If supplementary-photos data is collected, click ![](/img/en-img/addimg.jpg) to import images or videos from high-resolution supplementary photos for this station.

> [!warning] Panoramic Videos
> For panoramic cameras, import the original panoramic video. Panoramic images and edited MP4 files are not supported.

---

### Import Multi-Station LiDAR Data

After importing all data for one flight session, click Import LiDAR Data again and repeat the import workflow.

![](/img/en-img/importlidar2.jpg)

Import LiDAR data for all flight sessions sequentially.

---

### Import Aerial Photos

After LiDAR data import is finished, click ![](/img/en-img/addimg2.jpg) to import images or videos from aerial supplementary capture.

![](/img/en-img/importairimg.jpg)

---

### Import Preset Data

Click ![](/img/en-img/presetdata.jpg) and select an MPL file for one-click bulk data import.

> [!tip] Importing MPL Files
> Use this quick-import function if your device vendor’s processing software supports MPL file export.

---

### Export Preset Data

After reconstruction, click ![Export Preset Data](/img/cn-img/导出预置数据.jpg) to export preset data. You can then quickly reimport the original data when you rerun reconstruction or add high-resolution imagery, aerial imagery, or point clouds from other stations.

---

### Delete Images and Point Clouds

Delete redundant images or point-cloud data that are not required for reconstruction.

#### List-based Deletion

![](/img/en-img/deleteimg3.jpg)

Click the delete icon on the right side of each data entry to remove items.

#### Box-selection Deletion

![](/img/en-img/deleteimg2.jpg)

- Click icon ![](/img/en-img/image65.jpg) to draw a selection polygon on the map preview for photo deletion. Deleted photos will not participate in reconstruction.
- Left-click on the map or click ![](/img/en-img/image66.jpg) to create new vertices. Double-click the left mouse button to finish drawing. Right-click a vertex to remove it; hold down the left mouse button to drag vertices.

- Click ![](/img/en-img/image67.jpg) to delete photos inside the drawn area. Click ![](/img/en-img/image68.jpg) to delete photos outside the drawn area. Click ![](/img/en-img/image69.jpg) to cancel the current operation.
