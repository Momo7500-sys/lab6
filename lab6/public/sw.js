const CACHE_NAME = 'lorem-pwa-cache-v1';

// Список статических файлов для кеширования
const ASSETS_TO_CACHE = [
    '/',
    '/about',
    '/index.html',
    '/about.html',
    '/style.css',
    '/script.js',
    '/manifest.json',
    '/icon.svg'
];

// Событие установки Service Worker: сохраняем файлы в кеш
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log('Кеширование статических файлов');
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
});

// Событие активации: очистка старых версий кеша
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cache) => {
                    if (cache !== CACHE_NAME) {
                        return caches.delete(cache);
                    }
                })
            );
        })
    );
});

// Перехват сетевых запросов: отдаём из кеша при отсутствии интернета
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((cachedResponse) => {
            return cachedResponse || fetch(event.request);
        })
    );
});
