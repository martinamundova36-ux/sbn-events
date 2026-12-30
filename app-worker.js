// Always fetch current pages. Never store forms or media.
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.mode !== 'navigate' ||
      !request.url.startsWith(self.registration.scope)) return;
  event.respondWith(fetch(request, {cache:'no-cache'}).catch(() =>
    new Response(`<!doctype html><html lang="sk"><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>SBN Events</title><body style="background:#111110;color:white;text-align:center;padding:20vh 1rem;font:18px system-ui">
    <h1 style="color:#e4cf9f">SBN Events</h1><p>Stránku sa nepodarilo načítať. Skontrolujte pripojenie na internet.</p>
    <a style="color:#e4cf9f" href="">Skúsiť znova</a></body></html>`,
    {headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'}})));
});