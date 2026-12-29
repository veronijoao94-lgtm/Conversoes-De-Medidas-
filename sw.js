// Nome do cache com versão atualizada para forçar a limpeza do cache antigo
const CACHE_NAME = 'conversor-industrial-v2';

// Instalação: ativa imediatamente o novo Service Worker sem esperar fechar o app
self.addEventListener('install', function (event) {
  self.skipWaiting();
});

// Ativação: apaga todos os caches antigos e assume o controle das abas abertas
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (cacheNames) {
      return Promise.all(
        cacheNames
          .filter(function (name) { return name !== CACHE_NAME; })
          .map(function (name) { return caches.delete(name); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

// Requisições (Network First): tenta sempre baixar a versão mais nova da internet;
// se estiver sem internet, usa a cópia salva no cache
self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request)
      .then(function (response) {
        const clone = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(event.request, clone);
        });
        return response;
      })
      .catch(function () {
        return caches.match(event.request);
      })
  );
});