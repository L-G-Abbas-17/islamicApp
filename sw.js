const CACHE_NAME = "prayer-time-pwa-v23";
const APP_SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", event => {event.waitUntil((async()=>{const cache=await caches.open(CACHE_NAME);await cache.addAll(APP_SHELL);await self.skipWaiting();})());});
self.addEventListener("activate", event => {event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith("prayer-time-pwa-")&&k!==CACHE_NAME).map(k=>caches.delete(k)));await self.clients.claim();})());});
self.addEventListener("fetch", event => {
 const request=event.request;if(request.method!=="GET")return;const url=new URL(request.url);
 if(url.hostname==="cdnjs.cloudflare.com"){event.respondWith((async()=>{const cache=await caches.open(CACHE_NAME),cached=await cache.match(request);if(cached)return cached;try{const fresh=await fetch(request);if(fresh.ok)cache.put(request,fresh.clone());return fresh;}catch{return cached||Response.error();}})());return;}
 if(url.origin!==self.location.origin)return;
 if(request.mode==="navigate"){event.respondWith((async()=>{try{const fresh=await fetch(request);(await caches.open(CACHE_NAME)).put("./index.html",fresh.clone());return fresh;}catch{return(await caches.match("./index.html"))||(await caches.match("./"));}})());return;}
 event.respondWith((async()=>{const cached=await caches.match(request);if(cached)return cached;try{const fresh=await fetch(request);if(fresh.ok)(await caches.open(CACHE_NAME)).put(request,fresh.clone());return fresh;}catch{return cached||Response.error();}})());
});