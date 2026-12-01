// מאפשר להתקין את הכפר הדיגיטלי כאפליקציה. תמיד טוען את הגרסה העדכנית מהרשת.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => self.clients.claim());
self.addEventListener('fetch', () => {});
