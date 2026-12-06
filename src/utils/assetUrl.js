export function resolveAssetUrl(path) {
  if (!path) return "";
  if (/^(https?:)?\/\//i.test(path) || path.startsWith("data:") || path.startsWith("blob:")) {
    return path;
  }
  const base = import.meta.env.BASE_URL || "/";
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, "");
  const basePrefix = normalizedBase.replace(/^\/+/, "");
  if (basePrefix && cleanPath.startsWith(basePrefix)) {
    return `/${cleanPath}`;
  }
  return `${normalizedBase}${cleanPath}`;
}
