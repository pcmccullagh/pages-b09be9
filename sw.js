/* The site no longer uses a service worker. This removes the one installed by an
   earlier version. */
'use strict';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.registration.unregister()));
