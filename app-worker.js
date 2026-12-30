// Always fetch current pages. Never store forms or media.
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.mode !== 'navigate' ||
      !request.url.startsWith(self.registration.scope)) return;
  const page = new URL(request.url).pathname.split('/').pop();
  const lang = /^(en|ru|uk)[.-]/.exec(page)?.[1] || 'sk';
  const [notice, retry] = {
    sk:['Stránku sa nepodarilo načítať. Skontrolujte pripojenie na internet.','Skúsiť znova'],
    en:['Unable to load the page. Check your internet connection.','Try again'],
    ru:['Не удалось загрузить страницу. Проверьте подключение к интернету.','Повторить'],
    uk:['Не вдалося завантажити сторінку. Перевірте підключення до інтернету.','Спробувати знову']
  }[lang];
  event.respondWith(fetch(request, {cache:'no-cache'}).catch(() =>
    new Response(`<!doctype html><html lang="${lang}"><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>SBN Events</title><body style="background:#111110;color:white;text-align:center;padding:20vh 1rem;font:18px system-ui">
    <h1 style="color:#e4cf9f">SBN Events</h1><p>${notice}</p>
    <a style="color:#e4cf9f" href="">${retry}</a></body></html>`,
    {headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'}})));
});