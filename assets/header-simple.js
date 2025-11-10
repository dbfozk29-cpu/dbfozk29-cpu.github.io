/* /assets/header-simple.js
   심플 헤더 로더 (fetch로 header-simple.html 불러오기)
*/
(function (global) {
  function loadSimpleHeader(mountId = 'site-header', src = '/partials/header-simple.html') {
    var host = document.getElementById(mountId);
    if (!host) {
      console.warn('[header-simple] mount not found:', mountId);
      return;
    }
    fetch(src, { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.text();
      })
      .then(function (html) {
        host.innerHTML = html;
      })
      .catch(function (err) {
        host.innerHTML =
          '<div style="padding:10px;color:#b91c1c">헤더 로드 실패: ' + err + '</div>';
      });
  }

  // 전역 함수 등록 (중복 방지)
  if (!global.loadSimpleHeader) global.loadSimpleHeader = loadSimpleHeader;
})(window);
