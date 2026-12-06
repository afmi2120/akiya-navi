/* 公開用の静的ファイルを通信優先で取得する。保存先は配置ディレクトリごとに分ける。 */
const scopeUrl = self.registration.scope;
const cachePrefix = "akiya-navi:" + scopeUrl + ":";
const cacheName = cachePrefix + "v46";
const staticFiles = new Map(Object.entries({
  "./": ["text/html"],
  "index.html": ["text/html"],
  "style.css": ["text/css"],
  "app.js": ["text/javascript", "application/javascript"],
  "engine.js": ["text/javascript", "application/javascript"],
  "data.js": ["text/javascript", "application/javascript"],
  "manifest.webmanifest": ["application/manifest+json", "application/json"],
  "icon.svg": ["image/svg+xml"],
  "icon-192.png": ["image/png"],
  "icon-512.png": ["image/png"]
}).map(([path, types]) => [new URL(path, scopeUrl).href, types]));

function forbidsStorage(headers) {
  return /(?:^|,)\s*(?:private|no-store)\s*(?:=|,|$)/i.test(headers.get("Cache-Control") || "");
}

function canStore(url, response) {
  const type = (response.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase();
  const variesBy = (response.headers.get("Vary") || "").toLowerCase().split(",");
  return response.status === 200 && response.type === "basic" && !response.redirected &&
    response.url === url && staticFiles.get(url).includes(type) &&
    !forbidsStorage(response.headers) && variesBy.every(name => !name.trim() || name.trim() === "accept-encoding");
}

// Cookie・HTTP認証・独自ヘッダーを含まない公開ファイルだけを取得する。
function fetchPublicFile(url, redirect) {
  return fetch(url, { mode: "same-origin", credentials: "omit", cache: "no-store", redirect });
}

async function installFiles() {
  const cache = await caches.open(cacheName);
  await Promise.all(Array.from(staticFiles.keys(), async url => {
    const response = await fetchPublicFile(url, "manual");
    if (!response.ok) throw new Error("静的ファイルを取得できませんでした: " + url);
    if (canStore(url, response)) await cache.put(url, response);
    else await cache.delete(url);
  }));
  await self.skipWaiting();
}

self.addEventListener("install", event => event.waitUntil(installFiles()));
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      // 旧版は配置先を含まない akiya-navi-v数字 という名前を使用していた。
      const legacy = /^akiya-navi-v\d+$/.test(name);
      const ownVersion = name.startsWith(cachePrefix) && /^v\d+$/.test(name.slice(cachePrefix.length));
      if (name !== cacheName && (legacy || ownVersion)) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

function isPublicFileRequest(request) {
  if (request.method !== "GET" || !staticFiles.has(request.url)) return false;
  if (request.cache === "no-store" || forbidsStorage(request.headers)) return false;
  if (!request.destination && request.credentials === "include") return false;
  // 認証・Range・アプリ固有のヘッダーがある要求には、オフラインの控えも使わない。
  const publicHeaders = ["accept", "accept-language", "cache-control", "pragma", "upgrade-insecure-requests", "user-agent"];
  return Array.from(request.headers.keys()).every(name => publicHeaders.includes(name) || name.startsWith("sec-ch-ua"));
}

async function servePublicFile(request) {
  const url = request.url;
  let response;
  try {
    response = await fetchPublicFile(url, request.redirect);
  } catch {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(url);
    if (cached && canStore(url, cached)) return cached;
    return Response.error();
  }

  // 401・403や非公開に変わったファイルは、その応答を返して古い控えも外す。
  try {
    const cache = await caches.open(cacheName);
    if (canStore(url, response)) await cache.put(url, response.clone());
    else await cache.delete(url);
  } catch {
    // 端末の容量不足などで保存できなくても、取得済みの応答は利用できる。
  }
  return response;
}

self.addEventListener("fetch", event => {
  if (isPublicFileRequest(event.request)) event.respondWith(servePublicFile(event.request));
});
