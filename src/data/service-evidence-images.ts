import manifest from "./service-evidence-images.json";

const sources = new Set(manifest.sources);
const sizes = {
  hero: "(max-width: 790px) calc(100vw - 65px), (max-width: 1370px) 46vw, 620px",
  gallery: "(max-width: 640px) calc(100vw - 34px), (max-width: 1370px) 45vw, 640px",
  catalogue: "(max-width: 770px) calc(100vw - 53px), (max-width: 1370px) 29vw, 390px",
  feature: "(max-width: 790px) 46vw, (max-width: 1370px) 28vw, 380px",
  inset: "(max-width: 790px) 29vw, (max-width: 1370px) 17vw, 220px"
} as const;

export function responsiveEvidence(src: string, layout: keyof typeof sizes) {
  if (!sources.has(src)) return {};

  const name = src.slice(src.lastIndexOf("/") + 1, src.lastIndexOf("."));
  return {
    srcset: manifest.widths.map((width) => `${manifest.directory}/${name}-${width}.webp ${width}w`).join(", "),
    sizes: sizes[layout]
  };
}
