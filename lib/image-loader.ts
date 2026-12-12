// Static hosting has no image optimiser, so images are served as uploaded.
// This loader only adds the base path (for example /dev) when one is set,
// and does not add it twice if the image path already starts with it.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function imageLoader({ src }: { src: string }) {
  if (!src.startsWith("/") || !basePath) return src;
  if (src === basePath || src.startsWith(`${basePath}/`)) return src;
  return `${basePath}${src}`;
}
