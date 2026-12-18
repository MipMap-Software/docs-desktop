/**
 * 首页「三维重建工作流」连线绘制
 * 依据各节点真实坐标，在画布上叠加一层 SVG 连线，随窗口尺寸重绘。
 */

function draw(canvas: HTMLElement, svg: SVGSVGElement, previous: string) {
  const cRect = canvas.getBoundingClientRect();
  const box = (id: string) => {
    const el = canvas.querySelector<HTMLElement>(`#${id}`);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return {
      left: r.left - cRect.left,
      top: r.top - cRect.top,
      bottom: r.bottom - cRect.top,
      cx: r.left - cRect.left + r.width / 2,
      cy: r.top - cRect.top + r.height / 2,
    };
  };

  const optSrc = box("node-opt-src");
  const lidSrc = box("node-lid-src");
  const optImp = box("node-opt-imp");
  const lidImp = box("node-lid-imp");
  const settings = box("node-settings");
  const atNode = box("node-at");
  const atGroup = box("node-at-group");
  const output = box("node-output");
  const submit = box("node-submit");
  if (!optSrc || !lidSrc || !optImp || !lidImp || !settings || !atNode || !atGroup || !output || !submit) return;

  const parts: string[] = [];

  const arrowDown = (x: number, y: number, line: string, dashed = false) =>
    `<polyline points="${x - 4},${y - 5} ${x},${y} ${x + 4},${y - 5}" class="m2arrowhead ${dashed ? "dash" : "solid"}" data-line="${line}"/>`;

  const arrowRight = (x: number, y: number, line: string, dashed = false) =>
    `<polyline points="${x - 6},${y - 3.5} ${x - 1},${y} ${x - 6},${y + 3.5}" class="m2arrowhead ${dashed ? "dash" : "solid"}" data-line="${line}"/>`;

  const line = (d: string, kind: "solid" | "dash", track: string) =>
    `<path d="${d}" class="m2flow ${kind}" data-line="${track}"/>`;

  // 数据源 -> 新建工程
  parts.push(line(`M ${optSrc.cx} ${optSrc.bottom} L ${optImp.cx} ${optImp.top - 2}`, "solid", "optical"));
  parts.push(arrowDown(optImp.cx, optImp.top - 1, "optical"));
  parts.push(line(`M ${lidSrc.cx} ${lidSrc.bottom} L ${lidImp.cx} ${lidImp.top - 2}`, "solid", "lidar"));
  parts.push(arrowDown(lidImp.cx, lidImp.top - 1, "lidar"));

  // 双轨汇聚到重建设置
  const mergeY = optImp.bottom + (settings.top - optImp.bottom) * 0.52;
  const rad = 6;
  const targetY = settings.top;

  const converge = (fromCx: number, fromBottom: number, targetX: number, track: string) => {
    if (Math.abs(fromCx - targetX) <= 4) {
      parts.push(line(`M ${fromCx} ${fromBottom} L ${targetX} ${targetY - 2}`, "solid", track));
    } else {
      const dir = targetX > fromCx ? 1 : -1;
      parts.push(
        line(
          `M ${fromCx} ${fromBottom} L ${fromCx} ${mergeY - rad} Q ${fromCx} ${mergeY} ${fromCx + dir * rad} ${mergeY} L ${targetX - dir * rad} ${mergeY} Q ${targetX} ${mergeY} ${targetX} ${mergeY + rad} L ${targetX} ${targetY - 2}`,
          "solid",
          track
        )
      );
    }
    parts.push(arrowDown(targetX, targetY - 1, track));
  };

  converge(optImp.cx, optImp.bottom, settings.cx - 8, "optical");
  converge(lidImp.cx, lidImp.bottom, settings.cx + 8, "lidar");

  // 主干：重建设置 -> 成果类型（桌面端左侧直通 + 可选空三支路）
  const isDesktop = window.innerWidth > 640;
  if (isDesktop) {
    const trunkX = settings.left + 26;
    parts.push(line(`M ${trunkX} ${settings.bottom} L ${trunkX} ${output.top - 2}`, "solid", "shared"));
    parts.push(arrowDown(trunkX, output.top - 1, "shared"));

    parts.push(line(`M ${trunkX} ${atNode.cy} L ${atNode.left - 2} ${atNode.cy}`, "dash", "shared"));
    parts.push(arrowRight(atNode.left - 1, atNode.cy, "shared", true));

    parts.push(line(`M ${atNode.cx} ${atNode.bottom} L ${atNode.cx} ${atGroup.top - 2}`, "dash", "shared"));
    parts.push(arrowDown(atNode.cx, atGroup.top - 1, "shared", true));

    parts.push(line(`M ${atGroup.cx} ${atGroup.bottom} L ${atGroup.cx} ${output.top - 2}`, "dash", "shared"));
    parts.push(arrowDown(atGroup.cx, output.top - 1, "shared", true));
  } else {
    parts.push(line(`M ${settings.cx} ${settings.bottom} L ${atNode.cx} ${atNode.top - 2}`, "dash", "shared"));
    parts.push(arrowDown(atNode.cx, atNode.top - 1, "shared", true));

    parts.push(line(`M ${atNode.cx} ${atNode.bottom} L ${atGroup.cx} ${atGroup.top - 2}`, "dash", "shared"));
    parts.push(arrowDown(atGroup.cx, atGroup.top - 1, "shared", true));

    parts.push(line(`M ${atGroup.cx} ${atGroup.bottom} L ${output.cx} ${output.top - 2}`, "solid", "shared"));
    parts.push(arrowDown(output.cx, output.top - 1, "shared"));
  }

  // 成果类型 -> 提交重建
  parts.push(line(`M ${output.cx} ${output.bottom} L ${submit.cx} ${submit.top - 2}`, "solid", "shared"));
  parts.push(arrowDown(submit.cx, submit.top - 1, "shared"));

  const paths = parts.join("");
  if (previous !== paths) svg.innerHTML = paths;
  return paths;
}

export function setupWorkflow(canvas: HTMLElement) {
  const svg = canvas.querySelector<SVGSVGElement>("#wfSvgOverlay");
  if (!svg) return;

  let frame = 0;
  let previous = "";
  const scheduleDraw = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      previous = draw(canvas, svg, previous) ?? "";
    });
  };

  const controller = new AbortController();
  const options = { signal: controller.signal };
  for (const track of canvas.querySelectorAll<HTMLElement>(".m2track")) {
    const active = track.classList.contains("opt") ? "hov-opt" : "hov-lid";
    track.addEventListener("mouseenter", () => canvas.classList.add(active), options);
    track.addEventListener("mouseleave", () => canvas.classList.remove(active), options);
  }

  // 元素位移不触发 ResizeObserver，在悬停动画结束后校准连线。
  canvas.addEventListener("transitionend", (event) => {
    if (event.propertyName === "transform") scheduleDraw();
  }, options);
  const observer = new ResizeObserver(scheduleDraw);
  observer.observe(canvas);
  canvas.querySelectorAll('[id^="node-"]').forEach(node => observer.observe(node));
  window.addEventListener("resize", scheduleDraw, options);
  scheduleDraw();

  return () => {
    controller.abort();
    observer.disconnect();
    cancelAnimationFrame(frame);
    canvas.classList.remove("hov-opt", "hov-lid");
  };
}
