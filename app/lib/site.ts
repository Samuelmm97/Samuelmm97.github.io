import { BASE_PATH, SITE_URL } from "../../site.config";

export { BASE_PATH, SITE_URL };

export function publicPath(path: string) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalizedPath}`;
}

export function absolutePublicUrl(path: string) {
  return `${new URL(SITE_URL).origin}${publicPath(path)}`;
}
