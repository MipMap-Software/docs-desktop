---
title: Export Results
sidebar_position: 6
---

## Export Results

---

### Full Export

Export products for the full extent of the current view. If products have been cropped, the cropped version will be exported.

:::tip Steps

1. Select the output type to export: 2D / 3D / GS.

2. Click Export and select Full Export.

3. Click Browse and specify the target folder for exported products.

4. Select the output formats to export.

5. Click Export. The output folder will open automatically upon completion.
:::


![](/img/en-img/export2.jpg)

![](/img/en-img/exportresults.jpg)


**Other Operations**

- **Change Coordinate System** : Click Coordinate System on the export panel to select a target output coordinate system. Local coordinate systems cannot be changed.

- **Merge Results** : Check Merge products when exporting 3D products to combine 3D data into a single model file. Larger scenes consume more runtime memory. Merging is not available for B3DM and OSGB formats.

- **Y-axis Up** : Check the Y-axis Up option when exporting GS assets. The Gaussian splat coordinate system will be automatically converted to Y-axis Up for compatibility with Y-axis Up rendering environments including SuperSplat and Unity.

- **With Skybox** — Select this option when exporting GS assets to combine the skybox and the Gaussian splat model into a single file.

---

### Area Export

Draw a boundary to export only the selected area. This leaves the original project outputs unchanged.

> [!tip] Steps
> 1. Select the output type (2D, 3D, or GS), click **Export**, then select **Area Export**.
> 2. Left-click to add each vertex of the polygon. Double-click to finish drawing.
> 3. Adjust the crop as needed.
>    - **Adjust the boundary** — Hold down the left mouse button and drag a blue vertex to reshape the boundary.
>    - **Add a vertex** — Click the **+** on an edge to insert a vertex there.
>    - **Delete a vertex** — Right-click the vertex you want to remove.
>    - **Adjust the height** — For 3D outputs, drag the up arrow to adjust the upper limit and the down arrow to adjust the lower limit.
> 4. Review the boundary. Click **Confirm** to use the selected area for export or **Cancel** to discard the selection.
> 5. Click **Browse** and choose a destination folder.
> 6. Select the desired output format.
> 7. Click **Export**. The destination folder opens automatically when the export is complete.

![](/img/en-img/areaexport.jpg)

![](/img/en-img/areaexport2.jpg)

**Other Operations**

- **Change Coordinate System / Merge Results / Y-axis Up / With Skybox** — The same rules apply as in **Full Export**.

### Aerial Triangulation Export

:::tip Steps

1. Click AT to switch to the AT output panel.

2. Click Export.

3. Click Browse and specify the target folder for exported products.

4. Select the aerial-triangulation output formats to export.

5. Click Export. The output folder will open automatically upon completion.
:::


![](/img/en-img/atexport.jpg)


![](/img/en-img/atexport2.jpg)

**Other Operations**

- **Images Undistortion** : Check Undistort Images to export undistorted aerial-triangulation files together with corresponding undistorted images.
