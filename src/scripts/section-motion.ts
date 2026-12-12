const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const hoverInput = window.matchMedia("(any-hover: hover)");

export function connectSectionMotion(
  scene: HTMLElement,
  onChange: (playing: boolean) => void = () => {}
) {
  let inView = !("IntersectionObserver" in window);
  const pauseOnHover = !scene.hasAttribute("data-motion-continue-on-hover");
  let hovered = pauseOnHover && hoverInput.matches && scene.matches(":hover");
  const hasKeyboardFocus = () => scene.matches(":focus-visible, :has(:focus-visible)");
  let focused = hasKeyboardFocus();
  let playing = false;
  const touches = new Set<number>();

  const update = () => {
    const next = inView && !document.hidden && !reducedMotion.matches &&
      !hovered && !focused && touches.size === 0;
    if (next === playing) return;
    playing = next;
    scene.toggleAttribute("data-motion-playing", playing);
    onChange(playing);
  };

  if (pauseOnHover) {
    scene.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "touch") return;
      hovered = true;
      update();
    });
    scene.addEventListener("pointerleave", (event) => {
      if (event.pointerType === "touch") return;
      hovered = false;
      update();
    });
    hoverInput.addEventListener("change", () => {
      hovered = hoverInput.matches && scene.matches(":hover");
      update();
    });
  }
  scene.addEventListener("focusin", () => {
    // On touch, the press pauses the animation without carrying focus into later scrolling.
    focused = hasKeyboardFocus();
    update();
  });
  scene.addEventListener("focusout", (event) => {
    focused = event.relatedTarget instanceof HTMLElement &&
      scene.contains(event.relatedTarget) &&
      event.relatedTarget.matches(":focus-visible");
    update();
  });
  scene.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch") return;
    touches.add(event.pointerId);
    update();
  });
  const release = (event: PointerEvent) => {
    if (touches.delete(event.pointerId)) update();
  };
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      inView = entries.some((entry) => entry.isIntersecting);
      update();
    });
    observer.observe(scene);
  }
  reducedMotion.addEventListener("change", update);
  document.addEventListener("visibilitychange", update);
  update();
}
