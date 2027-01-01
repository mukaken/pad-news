// サイト内検索。見出しの検索欄（全ページ）と、検索ページ（/search/ と /en/search/）の動きです。
// 索引は同じサイトの search.json で、記事から自動で作られます。入れた言葉は、このブラウザーの外には送りません。
(function () {
  'use strict';
  var en = document.documentElement.lang === 'en';
  var T = en ? {
    loading: 'Loading the search data…', failed: "The search data couldn't be loaded. Reload the page and try again.",
    none: 'No pages found. Try fewer or shorter words.', some: function (n) { return n ? 'Below them are pages with some of the words.' : 'No page has all of the words. These pages have some of them.'; },
    count: function (n) { return n === 1 ? '1 page found.' : n + ' pages found.'; },
    all: 'All', kinds: { news: 'News', start: 'Beginner\'s guide', features: 'Feature guide', recipes: 'Recipes', examples: 'AI examples', errors: 'Errors', page: 'Lists and other pages' }
  } : {
    loading: '検索の準備をしています…', failed: '検索のデータを読み込めませんでした。ページを開き直してください。',
    none: '見つかりませんでした。言葉を減らすか、短くしてみてください。', some: function (n) { return n ? 'その下に、一部の言葉が入ったページも並べています。' : '全部の言葉が入ったページはありません。一部の言葉が入ったページです。'; },
    count: function (n) { return n + '件見つかりました。'; },
    all: 'すべて', kinds: { news: 'ニュース', start: '入門', features: '機能一覧', recipes: '逆引きレシピ', examples: 'AI活用例', errors: 'エラー逆引き', page: '一覧とそのほか' }
  };
  var NEWS = ['release', 'blog', 'docs', 'roadmap', 'tips', 'posts', 'en_news', 'news'];
  // カタカナで入れても英語の表記で見つかるようにする言葉
  var SAME = { 'エクセル': 'excel', 'アウトルック': 'outlook', 'シェアポイント': 'sharepoint', 'チームズ': 'teams', 'ウェブ': 'web' };

  // ---- 見出しの検索欄 ----
  document.querySelectorAll('.site-search').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = f.querySelector('input').value.trim();
      location.href = f.getAttribute('action') + (q ? '#q=' + encodeURIComponent(q) : '');
    });
  });

  // ---- 検索ページ ----
  var root = document.getElementById('search'); if (!root) return;
  var box = document.getElementById('search-q'), out = document.getElementById('search-status'), list = document.getElementById('search-results'),
    kindsBox = document.getElementById('search-kinds'), more = document.getElementById('search-more'), other = document.getElementById('search-other');
  var STEP = 20, docs = null, failed = false, kind = '', shown = STEP, hits = [], timer = 0;

  var CJK = /[\u3005\u3040-\u30ff\u3400-\u9fff\uff66-\uff9f]/, KATA = /[\u30a1-\u30fa]/, WORD = /[a-z0-9]/i, ESC = /[.*+?^${}()|[\]\\\/-]/g;
  var STOP = /^(a|an|the|to|in|on|of|for|from|with|and|or|is|are|do|does|did|can|how|what|when|where|why|i|my|it|you|we|be|if|by|at|[\u3040-\u309f見出使入時何])$/;
  function one(c) {
    if (c === "'") return "['’‘＇]"; if (c === '"') return '["“”＂]'; if (c === '~') return '[~〜～]';
    var k = c.charCodeAt(0), s = c.replace(ESC, '\\$&');
    return k > 32 && k < 127 ? '(?:' + s + '|' + String.fromCharCode(k + 65248) + ')' : s;
  }
  // 1つの言葉を、全角と半角、語尾の「ー」、カタカナの間の空白の違いを気にせず探す形にする
  function term(w) {
    var latin = !CJK.test(w), src = '', run = 0;
    if (latin && /[a-z]{3}s$/i.test(w) && !/ss$/i.test(w)) w = w.slice(0, -1);
    for (var i = 0; i < w.length; i++) {
      var c = w[i], next = w[i + 1] || '';
      if (KATA.test(c)) run++;
      if (c === 'ー') { src += run >= 3 && !KATA.test(next) ? 'ー?' : 'ー'; if (!KATA.test(next)) run = 0; else run++; }
      else {
        src += one(c);
        if (KATA.test(c) && !KATA.test(next) && next !== 'ー') { if (run >= 3) src += 'ー?'; run = 0; }
        else if (!KATA.test(c)) run = 0;
      }
      if (next && (CJK.test(c) || CJK.test(next))) src += '[\\s\u3000]?';
    }
    if (SAME[w]) src = '(?:' + src + '|' + SAME[w] + ')';
    // 「ループ」が「グループ」に当たらないよう、短いカタカナは言葉の始まりだけを見る
    return { re: new RegExp(src, 'gi'), latin: latin, kana: /^[\u30a1-\u30fc]{1,3}$/.test(w) };
  }
  function find(t, text, max, loose) {
    var r = [], m; t.re.lastIndex = 0;
    while (r.length < max && (m = t.re.exec(text))) {
      if (!m[0]) { t.re.lastIndex++; continue; }
      var before = m.index ? text[m.index - 1] : '';
      if (loose || !(t.latin && WORD.test(m[0][0]) && WORD.test(before)) && !(t.kana && /[\u30a1-\u30fc]/.test(before))) r.push([m.index, m.index + m[0].length]);
    }
    return r;
  }
  function flat(s) { return s.normalize('NFKC').toLowerCase().replace(/[\s'"`“”‘’「」。、,.:;<>]/g, ''); }

  function rank(terms, whole, loose, any) {
    var asked = flat(box.value);
    var n = docs.length, rows = docs.map(function (d) { return { d: d, w: [], have: 0 }; });
    terms.forEach(function (t, k) {
      var df = 0;
      rows.forEach(function (r) {
        var d = r.d, tf = find(t, d.b, 12, loose).length, s = 0;
        if (find(t, d.t, 1, loose).length) s += 12;
        if (find(t, d.s, 1, loose).length) s += 5;
        if (d.m && find(t, d.m.join('\n'), 1, loose).length) s += 5;
        if (tf) s += 1 + 3 * tf / (tf + 2);
        if (s) { df++; r.have++; } r.w[k] = s;
      });
      var idf = Math.log(1 + n / (df || 1));
      rows.forEach(function (r) { r.w[k] *= idf; });
    });
    return rows.filter(function (r) { return any ? r.have : r.have === terms.length; }).map(function (r) {
      var s = r.w.reduce(function (a, b) { return a + b; }, 0) * Math.pow(r.have / terms.length, 2);
      if (whole) { if (find(whole, r.d.t, 1, true).length) s += 15; else if (find(whole, r.d.b, 1, true).length) s += 5; }
      if (r.d.k === 'page') s *= 0.7;
      if (flat(r.d.t) === asked) s += 50;
      return { d: r.d, s: s, terms: terms, loose: loose };
    });
  }
  // 貼り付けたエラーの文が、エラー逆引き集のどの文に当たるか（「…」は、そのときの名前や値）
  function byMessage(raw) {
    var q = flat(raw), r = [];
    if (q.length < 8) return r;
    docs.forEach(function (d) {
      var best = 0;
      (d.m || []).forEach(function (m) {
        var parts = m.split('…').map(flat).filter(Boolean), len = parts.join('').length;
        if (len > 7 && parts.every(function (p) { return q.indexOf(p) >= 0; })) best = Math.max(best, len);
      });
      if (best) r.push({ d: d, s: 1000 + best, terms: [], loose: true });
    });
    var top = Math.max.apply(null, r.map(function (x) { return x.s - 1000; }));
    return r.filter(function (x) { return x.s - 1000 >= top * 0.6; });
  }
  function search(raw) {
    var q = raw.normalize('NFKC').trim(), words = q.split(/\s+/).filter(function (w) { return /[^\s\p{P}\p{S}]/u.test(w); });
    if (!words.length) return { hits: [] };
    var uniq = function (a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); };
    var pick = function (a) { a = uniq(a); var b = a.filter(function (w) { return !STOP.test(w); }); return (b.length ? b : a).slice(0, 12).map(term); };
    var msg = byMessage(raw), whole = q.length > 1 ? term(q.toLowerCase()) : null, full = 0, partial = false;
    var ts = pick(words.map(function (w) { return w.toLowerCase(); })), used = ts;
    var r = rank(ts, whole, false, false);
    // 文のまま入れたときは、引用符の中の名前とひらがなのつなぎを外し、漢字・カタカナ・英数字の言葉に分ける
    if (!r.length) {
      var bare = q.toLowerCase().replace(/'[^']*'|"[^"]*"|[‘“][^’”]*[’”]/g, ' '), cut = function (t) { return pick(t.match(/[a-z0-9][a-z0-9.+#_-]*|[\u30a1-\u30fc]+|[\u3005\u3400-\u9fff]+/g) || []); };
      [cut(bare), cut(q.toLowerCase())].forEach(function (b) { if (b.length) { if (!r.length) { r = rank(b, whole, false, false); used = b; } } });
      if (!r.length) r = rank(ts, whole, true, false);
    }
    // エラーの文らしい言葉なら、エラー逆引き集を上に出す
    if (/ません|エラー|失敗|止まる|error|fail|can't|couldn't|unable|not found/i.test(q)) r.forEach(function (x) { if (x.d.k === 'errors') x.s *= 1.8; });
    full = r.length;
    if (full < 5 && used.length > 1) {
      var extra = rank(used, whole, false, true).filter(function (x) { return !r.some(function (y) { return y.d === x.d; }); });
      extra.sort(function (a, b) { return b.s - a.s; });
      extra = extra.slice(0, 10); extra.forEach(function (x) { x.s /= 1000; }); partial = extra.length > 0; r = r.concat(extra);
    }
    if (msg.length) {
      partial = false;
      r = msg.concat(r.filter(function (x) { return !msg.some(function (m) { return m.d === x.d; }); }).slice(0, 10));
    }
    r.sort(function (a, b) { return b.s - a.s || (a.d.d < b.d.d ? 1 : -1); });
    return { hits: r, full: msg.length ? r.length : full, partial: partial };
  }

  // ---- 表示 ----
  function spans(h, text) {
    var a = []; h.terms.forEach(function (t) { a = a.concat(find(t, text, 60, h.loose)); });
    a.sort(function (x, y) { return x[0] - y[0]; });
    return a.reduce(function (r, s) { var l = r[r.length - 1]; if (l && s[0] <= l[1]) l[1] = Math.max(l[1], s[1]); else r.push(s.slice()); return r; }, []);
  }
  function mark(el, text, sp) {
    var p = 0;
    sp.forEach(function (s) { el.append(text.slice(p, s[0])); var m = document.createElement('mark'); m.textContent = text.slice(s[0], s[1]); el.append(m); p = s[1]; });
    el.append(text.slice(p));
  }
  function excerpt(h) {
    var width = en ? 200 : 110, best = null, all = [];
    h.terms.forEach(function (t, k) { find(t, h.d.b, 30, h.loose).forEach(function (s) { all.push([s[0], k]); }); });
    all.sort(function (a, b) { return a[0] - b[0]; });
    all.forEach(function (a, i) {
      var seen = {}, n = 0;
      for (var j = i; j < all.length && all[j][0] < a[0] + width - 30; j++) if (!seen[all[j][1]]) { seen[all[j][1]] = 1; n++; }
      if (!best || n > best.n) best = { at: a[0], n: n };
    });
    if (!best) return null;
    var b = h.d.b, from = Math.max(0, best.at - 25), stop = b.slice(from, best.at).search(/[。.!?] ?[^。.!?]*$/);
    if (stop >= 0) from += stop + 1; else if (en && from) from = b.indexOf(' ', from) + 1 || from;
    var to = Math.min(b.length, from + width);
    if (en && to < b.length) to = b.lastIndexOf(' ', to);
    var end = b.slice(best.at).search(/[\s。、（）()「」]/);
    return { text: (from ? '…' : '') + b.slice(from, to).trim() + (to < b.length ? '…' : ''), jump: b.substr(best.at, end > 0 ? Math.min(end, 40) : 40) };
  }
  function card(h) {
    var d = h.d, li = document.createElement('li'), a = document.createElement('a'), p = document.createElement('p'), meta = document.createElement('p'), b = document.createElement('span');
    var inTitle = spans(h, d.t), inSum = spans(h, d.s), ex = excerpt(h);
    li.className = 'card'; meta.className = 'post-meta'; b.className = 'badge badge-' + (d.k === 'news' ? d.c : d.k);
    b.textContent = T.kinds[d.k] || d.k; meta.append(b);
    if (d.k === 'news' && d.d) { var tm = document.createElement('time'); tm.dateTime = d.d; tm.textContent = d.d.replace(/-/g, '/'); meta.append(tm); }
    a.href = d.u + (ex && !inTitle.length && !inSum.length && ex.jump.length > 1 ? '#:~:text=' + encodeURIComponent(ex.jump).replace(/-/g, '%2D') : '');
    mark(a, d.t, inTitle);
    var h2 = document.createElement('h2'); h2.append(a);
    var text = inSum.length || !ex ? d.s : ex.text;
    mark(p, text, spans(h, text));
    li.append(meta, h2, p); return li;
  }
  function draw() {
    var counts = {}, use = hits.filter(function (h) { counts[h.d.k] = (counts[h.d.k] || 0) + 1; return !kind || h.d.k === kind; });
    var keys = Object.keys(T.kinds).concat(Object.keys(counts)).filter(function (k, i, a) { return counts[k] && a.indexOf(k) === i; });
    kindsBox.replaceChildren.apply(kindsBox, keys.length < 2 && !kind ? [] : [''].concat(keys).map(function (k) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'chip' + (k === kind ? ' is-active' : '');
      b.setAttribute('aria-pressed', String(k === kind)); b.dataset.k = k;
      b.textContent = (k ? T.kinds[k] || k : T.all) + ' ' + (k ? counts[k] : hits.length);
      return b;
    }));
    list.replaceChildren.apply(list, use.slice(0, shown).map(card));
    more.hidden = use.length <= shown;
  }
  function run() {
    var raw = box.value.trim(), h = raw ? '#q=' + encodeURIComponent(raw) : '';
    if (location.hash !== h && !/^#(?!q=)/.test(location.hash)) try { history.replaceState(null, '', location.pathname + h); } catch (e) {}
    other.href = other.getAttribute('data-base') + h;
    if (failed) { out.textContent = T.failed; return; }
    if (!docs) { out.textContent = raw ? T.loading : ''; return; }
    var r = search(raw); hits = r.hits; shown = STEP;
    if (kind && !hits.some(function (x) { return x.d.k === kind; })) kind = '';
    out.textContent = !raw ? '' : !hits.length ? T.none : [r.full ? T.count(r.full) : '', r.partial ? T.some(r.full) : ''].join(en ? ' ' : '').trim();
    draw();
  }
  function fromHash() {
    var m = /^#q=(.*)$/.exec(location.hash); if (!m) return;
    try { box.value = decodeURIComponent(m[1]); } catch (e) { box.value = m[1]; }
  }
  box.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 150); });
  root.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); clearTimeout(timer); run(); box.blur(); });
  kindsBox.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    kind = b.dataset.k; shown = STEP; draw();
    var again = kindsBox.querySelector('[aria-pressed="true"]'); if (again) again.focus();
  });
  more.addEventListener('click', function () { var n = shown; shown += STEP; draw(); var a = list.children[n]; if (a) a.querySelector('a').focus(); });
  window.addEventListener('hashchange', function () { fromHash(); run(); });
  fromHash(); run();
  if (!box.value && matchMedia('(hover: hover)').matches) box.focus();
  fetch(root.getAttribute('data-src')).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
    docs = d.filter(function (x) { return x && x.t; }); docs.forEach(function (x) { x.k = NEWS.indexOf(x.c) >= 0 ? 'news' : x.c; x.s = x.s || ''; x.b = x.b || ''; }); run();
  }).catch(function () { failed = true; run(); });
})();
