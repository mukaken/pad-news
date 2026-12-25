// エラーの文から記事を探す。貼り付けた全文でも、覚えている一部だけでも探せるようにします。
(function () {
  var box = document.getElementById('err-q'); if (!box) return;
  var norm = function (s) { return s.normalize('NFKC').toLowerCase().replace(/[\s'"`“”‘’「」。、,.:;：；<>]/g, ''); };
  var items = [].map.call(document.querySelectorAll('.err-list li'), function (li) {
    var msgs = JSON.parse(li.dataset.msgs || '[]') || [];
    return { li: li, text: norm(li.textContent + ' ' + msgs.join(' ')),
      msgs: msgs.map(function (m) { return m.split('…').map(norm).filter(function (p) { return p; }); }) };
  });
  var groups = document.querySelectorAll('.err-group'), out = document.getElementById('err-count');
  function score(it, raw, q) {
    var best = 0;
    it.msgs.forEach(function (parts) {
      var len = parts.reduce(function (n, p) { return n + p.length; }, 0);
      if (len > 5 && parts.every(function (p) { return q.indexOf(p) >= 0; })) best = Math.max(best, 1000 + len);
    });
    if (best) return best;
    var words = raw.split(/[\s　]+/).map(norm).filter(Boolean);
    return words.length && words.every(function (w) { return it.text.indexOf(w) >= 0; }) ? 1 : 0;
  }
  function run() {
    var raw = box.value.trim(), q = norm(raw), max = 0, n = 0;
    items.forEach(function (it) { it.s = q ? score(it, raw, q) : 1; max = Math.max(max, it.s); });
    items.forEach(function (it) { var on = it.s > 0 && (max < 1000 || it.s - 1000 >= (max - 1000) * 0.6); it.li.hidden = !on; if (on) n++; });
    groups.forEach(function (g) { g.hidden = !g.querySelector('li:not([hidden])'); });
    out.textContent = !q ? '' : n ? n + '本見つかりました。' : '見つかりませんでした。エラーの文の一部（名前や数字を除いた部分）だけを入れてみてください。';
  }
  box.addEventListener('input', run); run();
})();
