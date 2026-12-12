function layoutBox(element: HTMLElement, centered = false) {
  const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = element;
  // Layout offsets exclude the hover lift. The desktop core is centered by CSS transform.
  const left = offsetLeft - (centered ? offsetWidth / 2 : 0);
  const top = offsetTop - (centered ? offsetHeight / 2 : 0);
  return {
    left,
    top,
    right: left + offsetWidth,
    bottom: top + offsetHeight,
    x: left + offsetWidth / 2,
    y: top + offsetHeight / 2
  };
}

function desktopRoute(core: ReturnType<typeof layoutBox>, node: ReturnType<typeof layoutBox>) {
  const left = node.x < core.x;
  const above = node.y < core.y;
  const startX = left ? core.left : core.right;
  const endX = left ? node.right : node.left;
  const startY = above ? core.top : core.bottom;
  const endY = above ? node.bottom : node.top;
  const horizontalGap = left ? startX - endX : endX - startX;
  const verticalGap = above ? startY - endY : endY - startY;

  if (verticalGap > horizontalGap) {
    const middle = (startY + endY) / 2;
    const limit = (core.right - core.left) * 0.32;
    const port = core.x + Math.max(-limit, Math.min(limit, (node.x - core.x) / 2));
    return `M${port},${startY} C${port},${middle} ${node.x},${middle} ${node.x},${endY}`;
  }

  const middle = (startX + endX) / 2;
  const port = core.y + (startY - core.y) * Math.min(Math.abs(node.y - core.y) / (core.bottom - core.top), 0.64);
  return `M${startX},${port} C${middle},${port} ${middle},${node.y} ${endX},${node.y}`;
}

export function connectSystemMapRoutes(scene: HTMLElement) {
  const svg = scene.querySelector<SVGSVGElement>(".system-map__routes");
  const core = scene.querySelector<HTMLElement>(".system-map__core");
  const trunk = svg?.querySelector<SVGPathElement>("[data-map-trunk]");
  if (!svg || !core || !trunk) return;

  const nodes = Array.from(scene.querySelectorAll<HTMLElement>("[data-map-node]"));
  const paths = Array.from(svg.querySelectorAll<SVGGElement>("[data-map-route]"));
  const targets = nodes.flatMap((node) => {
    const path = paths.find((group) => group.dataset.mapRoute === node.dataset.mapNode);
    const base = path?.querySelector<SVGPathElement>(".route");
    const pulse = path?.querySelector<SVGPathElement>(".home-map-signal");
    return base && pulse ? [{ node, base, pulse }] : [];
  });

  const update = () => {
    const { clientWidth, clientHeight } = svg;
    if (!clientWidth || !clientHeight) return;
    svg.setAttribute("viewBox", `0 0 ${clientWidth} ${clientHeight}`);

    const stacked = getComputedStyle(core).position !== "absolute";
    const coreBox = layoutBox(core, !stacked);
    const boxes = targets.map(({ node }) => layoutBox(node));
    const lane = boxes.length > 1 ? (boxes[0].right + boxes[1].left) / 2 : coreBox.x;
    let trunkEnd = coreBox.bottom;

    targets.forEach(({ base, pulse }, index) => {
      const box = boxes[index];
      if (!stacked) {
        const route = desktopRoute(coreBox, box);
        base.setAttribute("d", route);
        pulse.setAttribute("d", route);
        return;
      }

      // The two columns share a single visible line down the central gap.
      const end = box.x < lane ? box.right : box.left;
      const bend = Math.min(8, Math.abs(end - lane));
      const branchY = box.y - bend;
      const corner = lane + Math.sign(end - lane) * bend;
      const branch = `Q${lane},${box.y} ${corner},${box.y} H${end}`;
      base.setAttribute("d", `M${lane},${branchY} ${branch}`);
      pulse.setAttribute("d", `M${lane},${coreBox.bottom} V${branchY} ${branch}`);
      trunkEnd = Math.max(trunkEnd, branchY);
    });

    if (stacked) trunk.setAttribute("d", `M${lane},${coreBox.bottom} V${trunkEnd}`);
    else trunk.removeAttribute("d");
  };

  update();
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(update);
    [svg, core, ...nodes].forEach((element) => observer.observe(element));
  } else {
    window.addEventListener("resize", update);
  }
}
