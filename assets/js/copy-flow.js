// 「フローをコピー」ボタン。PAD に貼るときのために、改行を Windows の形にそろえます。
(function () {
  var en = document.documentElement.lang === 'en';
  var OK = en ? 'Copied. Paste it into the flow designer.' : 'コピーしました。フロー デザイナーに貼り付けてください。';
  var NG = en ? 'Could not copy. Select the text below and press Ctrl + C.' : 'コピーできませんでした。下の文字が選ばれているので、Ctrl + C を押してください。';
  function old(text) {
    var t = document.createElement('textarea');
    t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    var done = false;
    try { done = document.execCommand('copy'); } catch (e) { done = false; }
    document.body.removeChild(t);
    return done;
  }
  Array.prototype.forEach.call(document.querySelectorAll('.flow-copy'), function (b) {
    b.hidden = false;
    b.addEventListener('click', function () {
      var part = b.closest('.flow-part'), code = part.querySelector('pre code'), state = part.querySelector('.flow-state');
      var text = code.textContent.replace(/\r?\n/g, '\r\n');
      function show(ok) {
        state.textContent = ok ? OK : NG;
        if (ok) return;
        part.querySelector('details').open = true;
        var r = document.createRange(), s = window.getSelection();
        r.selectNodeContents(code); s.removeAllRanges(); s.addRange(r);
      }
      state.textContent = '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { show(true); }, function () { show(old(text)); });
      } else { show(old(text)); }
    });
  });
})();
