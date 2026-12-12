import { connectSectionMotion } from "./section-motion";

const turn = 2 * Math.PI;
const wideViewport = window.matchMedia("(min-width: 920px)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

export function initIndustryOrbit(board: HTMLElement) {
  const links = [...board.querySelectorAll<HTMLAnchorElement>(".market-node")];
  const track = board.querySelector<SVGSVGElement>(".industry-orbit__track");
  const farArc = track?.querySelector<SVGPathElement>(".industry-orbit__far-arc");
  const nearArc = track?.querySelector<SVGPathElement>(".industry-orbit__near-arc");
  if (links.length === 0 || !track || !farArc || !nearArc) return;

  // Preserve the tab order while placing the foreground links around the return arc.
  const backCount = Math.ceil(links.length / 2);
  const planets = [...links.slice(0, backCount), ...links.slice(backCount).reverse()];
  let width = 0;
  let height = 0;
  let diameter = 0;
  let phase = 0;
  let elapsed = 0;
  let lastFrame: number | undefined;
  let frameId: number | undefined;
  let playing = false;

  function project(progress: number) {
    const position = progress % 1;
    if (wideViewport.matches) {
      const angle = position * turn;
      const depth = Math.sin(angle);
      const scale = 1 / (1 - 0.18 * depth);
      const horizontal = width * 0.388 * Math.cos(angle);
      return {
        x: width / 2 + horizontal * scale,
        y: height * 0.42 + (height * 0.32 * depth - horizontal * 0.045) * scale,
        depth,
        scale
      };
    }

    // Distance along a vertical capsule keeps the links equally spaced at the turns.
    const radius = Math.min(width * 0.28, 187);
    const straight = Math.max(0, height - diameter - 30 - 2 * radius);
    const arc = Math.PI * radius;
    const x = width / 2;
    const top = (height - straight) / 2;
    const bottom = top + straight;
    const distance = position * 2 * (straight + arc);
    let point: { x: number; y: number };
    if (distance < arc) {
      const angle = Math.PI + distance / radius;
      point = { x: x + radius * Math.cos(angle), y: top + radius * Math.sin(angle) };
    } else if (distance < arc + straight) {
      point = { x: x + radius, y: top + distance - arc };
    } else if (distance < 2 * arc + straight) {
      const angle = (distance - arc - straight) / radius;
      point = { x: x + radius * Math.cos(angle), y: bottom + radius * Math.sin(angle) };
    } else {
      point = { x: x - radius, y: bottom - (distance - 2 * arc - straight) };
    }
    return { ...point, depth: 0, scale: 1 };
  }

  function drawArc(start: number) {
    const steps = 60;
    return Array.from({ length: steps + 1 }, (_, step) => {
      const { x, y } = project(start + step / (2 * steps));
      return (step === 0 ? "M" : "L") + x.toFixed(2) + " " + y.toFixed(2);
    }).join(" ");
  }

  function drawPlanets() {
    const wide = wideViewport.matches;
    const start = wide ? 196 / 360 : 0.92;
    if (wide) board.style.setProperty("--orbit-spin", (elapsed % 31_000) / 31_000 * 360 + "deg");
    for (const [index, planet] of planets.entries()) {
      const { x, y, depth, scale } = project(start + phase + index / planets.length);
      planet.style.setProperty("--orbit-x", x.toFixed(2) + "px");
      planet.style.setProperty("--orbit-y", y.toFixed(2) + "px");
      if (wide) {
        planet.style.setProperty("--orbit-scale", scale.toFixed(4));
        planet.style.setProperty("--orbit-brightness", (0.95 + 0.08 * depth).toFixed(3));
        planet.style.setProperty("--orbit-layer", String(102 + Math.round(100 * depth)));
      }
    }
  }

  function animate(time: number) {
    if (lastFrame !== undefined) {
      const delta = Math.min(time - lastFrame, 50);
      elapsed += delta;
      phase = (phase + delta / (wideViewport.matches ? 52_000 : 112_000)) % 1;
    }
    lastFrame = time;
    drawPlanets();
    frameId = requestAnimationFrame(animate);
  }

  function updatePlayback() {
    const run = playing && width > 0 && height > 0 && !reducedMotion.matches;
    if (run && frameId === undefined) {
      frameId = requestAnimationFrame(animate);
    } else if (!run && frameId !== undefined) {
      cancelAnimationFrame(frameId);
      frameId = undefined;
      lastFrame = undefined;
    }
  }

  const updateGeometry = () => {
    const enabled = !reducedMotion.matches;
    board.toggleAttribute("data-orbit-ready", enabled);
    width = board.clientWidth;
    height = board.clientHeight;
    if (enabled && width > 0 && height > 0) {
      diameter = wideViewport.matches ? Math.min(width * 0.169, height * 0.261) : Math.min(width * 0.38, 146);
      board.style.setProperty("--orbit-diameter", diameter + "px");
      track.setAttribute("viewBox", "0 0 " + width + " " + height);
      farArc.setAttribute("d", drawArc(wideViewport.matches ? 0.5 : 0));
      nearArc.setAttribute("d", drawArc(wideViewport.matches ? 0 : 0.5));
      drawPlanets();
    }
    updatePlayback();
  };

  if (typeof ResizeObserver === "function") new ResizeObserver(updateGeometry).observe(board);
  else window.addEventListener("resize", updateGeometry);
  wideViewport.addEventListener("change", updateGeometry);
  reducedMotion.addEventListener("change", updateGeometry);
  updateGeometry();
  connectSectionMotion(board, (next) => {
    playing = next;
    updatePlayback();
  });
}
