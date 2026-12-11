// 최소 스크립트: 푸터의 연도를 자동으로 표시합니다.
(function () {
  var y = document.getElementById('year');
  if (y) { y.textContent = new Date().getFullYear(); }
})();

// 현재 보고 있는 페이지의 메뉴를 강조
(function () {
  var page = location.pathname.split('/').pop() || 'index.html';
  var links = document.querySelectorAll('nav a');
  for (var i = 0; i < links.length; i++) {
    if (links[i].getAttribute('href') == page) {
      links[i].className = 'active';
    }
  }
})();
