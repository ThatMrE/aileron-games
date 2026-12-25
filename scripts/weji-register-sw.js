/* Weji PWA service-worker registration, shared by every Weji page.
   Scope "/weji" covers /weji.html and /weji-*.html so the whole
   multi-page app is controlled and cached, while the site's other
   app workers (e.g. dice-sw.js at scope "/") keep their own pages. */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/weji-sw.js', { scope: '/weji' }).catch(() => {});
  });
}
