const INDEXED_PATH_PREFIXES = [
  "/halal-food-places/",
  "/brands/",
  "/neighbourhoods/",
  "/malls/",
  "/mrt-stations/"
];

export function lowercaseRedirectUrl(requestUrl) {
  const url = new URL(requestUrl);
  const lowercasePath = url.pathname.toLowerCase();
  const isLegacyFoodPlacesPath = lowercasePath.startsWith("/food-places/");
  const isIndexedPath = INDEXED_PATH_PREFIXES.some((prefix) => lowercasePath.startsWith(prefix));
  if (!isLegacyFoodPlacesPath && !isIndexedPath) return null;

  let canonicalPath = isLegacyFoodPlacesPath
    ? lowercasePath.replace(/^\/food-places\//, "/halal-food-places/")
    : lowercasePath;
  const lastSegment = canonicalPath.split("/").pop() ?? "";
  if (!canonicalPath.endsWith("/") && !lastSegment.includes(".")) {
    canonicalPath = `${canonicalPath}/`;
  }
  if (url.pathname === canonicalPath) return null;

  url.pathname = canonicalPath;
  return url.href;
}

export const onRequest = [
  async ({ request, next }) => {
    const redirectUrl = lowercaseRedirectUrl(request.url);
    if (redirectUrl) return Response.redirect(redirectUrl, 301);

    return next();
  }
];
