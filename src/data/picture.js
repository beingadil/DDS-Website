// Responsive <picture> builder. Each page passes its own image manifest, so a
// page only carries data for the images it actually shows.
import { escapeHtml } from "../util.js";
import { img } from "./site.js";

export function createPicture(manifest) {
  return function picture(path, opts = {}) {
    const {
      alt = "",
      sizes = "100vw",
      loading = "lazy",
      decoding = "async",
      fetchpriority,
      className = "",
      style = "",
      width,
      height,
      ariaHidden = false,
    } = opts;
    const meta = manifest[path];
    const w = width || meta?.w;
    const h = height || meta?.h;
    const bg = meta?.lqip
      ? `background-image:url("${meta.lqip}");background-size:cover;background-position:center`
      : "";
    const imgStyle = [bg, style].filter(Boolean).join(";");
    const attrs = [
      `src="${img(path)}"`,
      `alt="${escapeHtml(alt)}"`,
      w ? `width="${w}"` : "",
      h ? `height="${h}"` : "",
      `loading="${loading}"`,
      `decoding="${decoding}"`,
      fetchpriority ? `fetchpriority="${fetchpriority}"` : "",
      className ? `class="${className}"` : "",
      imgStyle ? `style="${escapeHtml(imgStyle)}"` : "",
      ariaHidden ? `aria-hidden="true"` : "",
    ]
      .filter(Boolean)
      .join(" ");
    if (!meta) return `<img ${attrs}>`;
    return `<picture>
    <source type="image/avif" srcset="${meta.avif}" sizes="${escapeHtml(sizes)}">
    <source type="image/webp" srcset="${meta.webp}" sizes="${escapeHtml(sizes)}">
    <img ${attrs}>
  </picture>`;
  };
}
