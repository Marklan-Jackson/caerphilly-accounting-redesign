// Static hosting has no image optimiser, so images are served as uploaded.
// This loader adds the base path (for example /dev) when one is set, and does
// not add it twice if the image path already starts with it.
// The width is added as a query string only so Next.js knows the loader handles
// it. The web server ignores the query string and serves the same file.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}) {
  if (!src.startsWith("/")) return src;
  const alreadyPrefixed =
    !basePath || src === basePath || src.startsWith(`${basePath}/`);
  const path = alreadyPrefixed ? src : `${basePath}${src}`;
  return `${path}?w=${width}`;
}
