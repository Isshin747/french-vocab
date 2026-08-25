const CACHE_NAME =
  "french-vocab-v1";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json",
  "./icon.png"
];


// インストール時
self.addEventListener(
  "install",
  function(event) {

    event.waitUntil(

      caches
        .open(CACHE_NAME)

        .then(function(cache) {

          return cache.addAll(
            FILES_TO_CACHE
          );

        })

    );

  }
);


// ページを開いたとき
self.addEventListener(
  "fetch",
  function(event) {

    event.respondWith(

      caches.match(
        event.request
      )

      .then(function(response) {

        if (response) {
          return response;
        }

        return fetch(
          event.request
        );

      })

    );

  }
);