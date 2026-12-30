/* e-TAQ: service worker ringkas supaya boleh dipasang sebagai app. Tiada simpanan; semua terus dari internet. */
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(){});
