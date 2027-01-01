// アクション辞典（/actions/ と /en/actions/）の検索。名前、説明、探すときの言葉（data-k）から探します。
// 入れた言葉は、このブラウザーの外には送りません。
(function () {
  'use strict';
  var box = document.getElementById('ad-q'); if (!box) return;
  var en = document.documentElement.lang === 'en';
  var T = en ? {
    count: function (n) { return n === 1 ? '1 action found.' : n + ' actions found.'; },
    part: 'No action matches all the words. These match some of them.', also: ' Below them are actions that match some of the words.',
    none: 'Nothing found. Try shorter or different words.'
  } : {
    count: function (n) { return n + '個見つかりました。'; },
    part: '全部の言葉に合うアクションはありません。一部の言葉に合うものです。', also: 'その下に、一部の言葉に合うものも並べています。',
    none: '見つかりませんでした。言葉を短くするか、別の言い方で試してください。'
  };
  // 同じ意味として探す言葉。1行が1つの意味です。日本語は言葉の途中、英語は単語の始まりが合えば当たります。
  var SAME = [
    'エクセル 表計算 excel', 'アウトルック outlook', 'ワード word', 'パワーポイント パワポ powerpoint', 'アクセス access', 'シェアポイント sharepoint', 'チームズ teams', 'データバース dataverse',
    'ブック ワークブック workbook', 'ワークシート シート sheet worksheet', 'ブラウザー ブラウザ browser', 'ウェブ サイト ホームページ webページ web website site webpage', 'メール 電子メール email mail message',
    'フォルダー フォルダ ディレクトリ folder directory', 'ファイル file', 'クリップボード clipboard', 'データベース database db', 'データテーブル テーブル 表 table datatable', 'リスト 配列 一覧 list array',
    '開く 開い 開き 起動 立ち上げ 立上げ open launch start', '閉じ 終了 終わら 終える 終わる close quit exit end', '保存 セーブ save',
    '読み取 読み込 読む 読み 読んで 取り込 取得 取り出 抽出 抜き出 取る 取って 取りたい read get extract retrieve fetch import', '書き込 書き出 書く 書い 書き 入力 記入 write enter populate fill type input',
    '転記 write', '削除 消す 消し 消去 消える 取り除 なくす delete remove erase clear', 'コピー 複製 複写 copy duplicate', '貼り付 貼る 貼り ペースト paste', '移動 移す 移し 動かす move',
    '名前を変え 名前の変更 名前を変更 リネーム 名変更 名を変 rename', '置換 置き換え 置換え 差し替え replace substitute', '検索 探す 探し 見つけ 調べ search find look lookup', '並べ替え 並び替え 並べかえ ソート sort order reorder',
    '絞り込 絞る フィルター フィルタ 条件に合う filter', '結合 連結 つなげ つなぐ つなぎ くっつけ 統合 マージ まとめ merge join combine concatenate append', '分割 分け 切り分け split separate divide', '追加 足す 足し 増やす 挿入 add insert append',
    '作成 作る 作り 作っ create make new', '変換 変え convert change', '待つ 待機 待って 待ち 待た wait', 'くり返 繰り返 繰返 ループ 反復 loop repeat iterate', 'クリック 押す 押し click press', '送信 送る 送り 送っ send',
    '返信 応答 reply respond', '転送 forward', '添付 attach attachment', '印刷 プリント print', '圧縮 zip compress', '解凍 展開 unzip extract', '暗号化 encrypt', '復号 解読 decrypt',
    '計算 足し算 引き算 calculate', '数える カウント 数を count', '合計 sum total', '四捨五入 切り捨て 切り上げ 端数 round truncate', '重複 ダブり 二重 duplicate duplicates dedupe', '空白 スペース whitespace spaces blank', '空行 空の行 empty',
    '日付 日時 date datetime', '時刻 時間 time', '今日 本日 today', '翌日 明日 あした tomorrow', '昨日 前日 yesterday', '現在 今の current now',
    '文字 文字列 テキスト 文章 text string', '数値 数字 number numeric', '正規表現 regex regular', '変数 variable', '値 value', '分岐 場合分け もし 条件 condition if branch', 'エラー 例外 失敗 error exception fail',
    '続け 続行 continue', '無視 スキップ 飛ばす 飛ばし ignore skip', '再試行 リトライ やり直 retry', '画面 screen', 'スクリーンショット スクショ キャプチャ 画面を撮 画面を画像 screenshot capture', '画像 写真 image picture photo', '文字認識 ocr',
    '翻訳 translate translation', '要約 summarize summary', '生成ai chatgpt gpt llm', 'ダウンロード download', 'アップロード upload', 'マウス mouse', 'キーボード keyboard', 'ショートカット shortcut hotkey', 'ウィンドウ ウインドウ window', 'アプリ アプリケーション ソフト application app program',
    'ボタン button', '入力欄 テキストボックス テキストフィールド field textbox', 'チェックボックス checkbox check', 'プルダウン ドロップダウン コンボボックス dropdown drop-down combo', 'セル cell', '行 row', '列 column', '最終行 最後の行 last', '色 カラー color colour',
    'マクロ vba macro', 'パスワード password', 'ログイン サインイン login sign-in signin', 'ログ 記録 log record', '通知 知らせ notify notification alert', 'メッセージ ポップアップ popup pop-up dialog', 'サブフロー subflow', '別のフロー 子フロー child', '選ぶ 選択 選ん 選ば select choose pick',
    '比べ 比較 突き合わせ compare', '同期 sync synchronize', '電源 シャットダウン shutdown', '再起動 restart reboot', 'スリープ sleep', '乱数 ランダム random', 'コマンド command', 'メモ コメント comment note', '全部 すべて 全て 全件 all every', '最大化 maximize', '最小化 minimize', '最前面 前面 手前 foreground front'
  ].map(function (l) { return l.split(' ').map(flat); });
  var STOP = /^(a|an|the|to|in|on|of|for|from|with|and|or|is|are|be|do|does|how|can|i|my|me|it|its|this|that|what|when|want|need|into|by|at|as|using|use|one|action|actions|pad|したい|方法|やり方|アクション|使い方)$/;
  var CJK = /[\u3005\u3040-\u30ff\u3400-\u9fff]/, KATA = /[\u30a1-\u30fa]/;

  // 全角と半角、大文字と小文字、空白、長音の違いをなくす
  function flat(s) { s = s.normalize('NFKC').toLowerCase(); return s.replace(/([^\x00-\x7f])\s+/g, '$1').replace(/\s+([^\x00-\x7f])/g, '$1').replace(/[\s。、，．「」『』（）()"'“”‘’!?！？:;：；・%~〜]+/g, ' ').replace(/ー/g, '').trim(); }
  // 1つの言葉が文の中にあるか。英語は単語の始まり、3文字までのカタカナは言葉の始まりだけを見る
  function has(text, w) {
    var i = -1, latin = !CJK.test(w), kana = /^[\u30a1-\u30fa]{1,3}$/.test(w);
    while ((i = text.indexOf(w, i + 1)) >= 0) {
      var b = i ? text[i - 1] : '', a = text[i + w.length] || '';
      if (w === '行' && /[実改進移並]/.test(b)) continue; // 「実行」や「改行」を「行」と取り違えない
      if (latin ? !/[a-z0-9]/.test(b) && (w.length > 2 || !/[a-z0-9]/.test(a)) : !(kana && KATA.test(b) && w !== 'テブル' && w !== 'リスト')) return true;
    }
    return false;
  }
  // 入れた言葉を、意味の分かる言葉に分ける。文のまま入れても、助詞と語尾を外して探せる
  function terms(raw) {
    var out = [], seen = {};
    function add(t) { var key = t.same ? 'c' + t.same.join() : t.w; if (!seen[key]) { seen[key] = 1; out.push(t); } }
    flat(raw).split(' ').forEach(function (word) {
      if (!word || STOP.test(word)) return;
      var rest = '', i = 0;
      while (i < word.length) {
        var best = null;
        SAME.forEach(function (g) { g.forEach(function (s) {
          if (best && s.length <= best.w.length || word.substr(i, s.length) !== s) return;
          if (!CJK.test(s)) { if (i && /[a-z0-9]/.test(word[i - 1]) || !/^(s|es|d|ed|ing|r|er)?(?![a-z0-9])/.test(word.slice(i + s.length))) return; }
          else if (/^[\u30a1-\u30fa]+$/.test(s) && (i && KATA.test(word[i - 1]) || KATA.test(word[i + s.length] || '')) && s.length < 4) return;
          best = { w: s, same: g };
        }); });
        if (best) { add(best); i += best.w.length; if (!CJK.test(best.w)) i += /^[a-z]*/.exec(word.slice(i))[0].length; rest += ' '; }
        else rest += word[i++];
      }
      (rest.match(/[a-z0-9][a-z0-9.+#_\/-]*|[\u30a1-\u30fa]+|[\u3005\u3400-\u9fff]+/g) || []).forEach(function (c) {
        if (STOP.test(c) || /^[のをにがはでとやもへ]$/.test(c)) return;
        if (/^[a-z]{4,}$/.test(c)) c = c.replace(/(ies|es|s|ing|ed)$/, '');
        add({ w: c });
      });
      if (!out.length && word.length > 1 && !/[^\u3040-\u309f]/.test(word)) add({ w: word.replace(/./g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 96); }) }); // ひらがなだけなら、カタカナで探す
    });
    return out;
  }
  var items = [].map.call(document.querySelectorAll('#ad-all li[id]'), function (li, n) {
    var h = li.querySelector('h3'), a = h.querySelector('a'), o = h.querySelector('span'), k = li.getAttribute('data-k') || '';
    return { li: li, n: n, home: li.parentNode, g: li.closest('section').dataset.g, low: li.hasAttribute('data-low'),
      name: flat(a.textContent), names: flat(a.textContent) + ' | ' + flat(o ? o.textContent : ''), group: flat(li.querySelector('.ad-g').textContent),
      keys: k.split(/[、,]\s*/).filter(Boolean).map(flat), kt: k.split(/[、,]\s*/).map(flat).join(' | '),
      desc: flat(li.querySelector('.ad-d').textContent), all: '' };
  });
  function rank(raw) {
    var ts = terms(raw), q = flat(raw), hits = [], lost = false;
    if (!ts.length) return { full: [], part: [] };
    var per = ts.map(function (t) {
      var df = 0, s = items.map(function (it) {
        var v = 0;
        [[it.names, 10], [it.kt, 8], [it.desc, 3], [it.group, 4]].forEach(function (f) {
          if (has(f[0], t.w)) v += f[1]; else if (t.same && t.same.some(function (x) { return has(f[0], x); })) v += f[1] * 0.7;
        });
        if (v) df++; return v;
      });
      if (!df) lost = true;
      var idf = Math.log(1 + items.length / (df || 1)); return s.map(function (v) { return v * idf; });
    });
    items.forEach(function (it, i) {
      var have = 0, s = 0; per.forEach(function (p) { if (p[i]) { have++; s += p[i]; } });
      if (!have) return;
      // 1つの「探すときの言葉」の中に全部の言葉がそろっていれば、いちばん近い
      var one = it.keys.concat(it.names.split(' | ')).reduce(function (m, k) {
        if (!k) return m;
        if (k === q) return Math.max(m, 60);
        var all = ts.every(function (t) { return has(k, t.w) || t.same && t.same.some(function (x) { return has(k, x); }); });
        return all ? Math.max(m, 30 * Math.min(1, q.length / k.length + 0.3)) : m;
      }, 0);
      s = s * Math.pow(have / ts.length, 2) + one;
      if (it.low) s *= 0.4;
      hits.push({ it: it, s: s, have: have, full: have === ts.length });
    });
    hits.sort(function (a, b) { return b.s - a.s || a.it.n - b.it.n; });
    return { full: hits.filter(function (h) { return h.full; }), part: hits.filter(function (h) { return !h.full && !(lost && h.have < 2); }) };
  }

  // ---- 表示 ----
  var sel = document.getElementById('ad-g'), out = document.getElementById('ad-status'), list = document.getElementById('ad-results'), site = document.getElementById('ad-site'), all = document.getElementById('ad-all');
  var groups = all.querySelectorAll('section'), timer = 0, moved = [];
  function run(keep) {
    var raw = box.value.trim(), g = sel.value;
    moved.sort(function (a, b) { return a.n - b.n; }).forEach(function (it) { it.home.append(it.li); });
    if (moved.length) groups.forEach(function (s) { var ul = s.querySelector('ul'), l = items.filter(function (it) { return it.home === ul; }); if (l.length) ul.append.apply(ul, l.map(function (it) { return it.li; })); });
    moved = [];
    if (raw) {
      var r = rank(raw), ok = function (h) { return !g || h.it.g === g; }, full = r.full.filter(ok), part = r.part.filter(ok);
      part = full.length < 5 ? part.slice(0, 10) : [];
      moved = full.concat(part).map(function (h) { return h.it; });
      list.append.apply(list, moved.map(function (it) { return it.li; }));
      out.textContent = full.length ? T.count(full.length) + (part.length ? T.also : '') : part.length ? T.part : T.none;
    } else out.textContent = '';
    site.hidden = !raw; site.href = site.getAttribute('data-base') + '#q=' + encodeURIComponent(raw);
    list.hidden = !raw; all.hidden = !!raw;
    groups.forEach(function (s) { s.hidden = !!g && s.dataset.g !== g; });
    if (!keep) { var h = raw ? '#q=' + encodeURIComponent(raw) : ''; if (location.hash !== h) try { history.replaceState(null, '', location.pathname + h); } catch (e) {} }
  }
  // #q=言葉 なら検索、#excel-launchexcel のような名前なら、そのアクションを開く
  function fromHash() {
    var m = /^#q=(.*)$/.exec(location.hash), id = location.hash.slice(1);
    if (m) { try { box.value = decodeURIComponent(m[1]); } catch (e) { box.value = m[1]; } run(true); return; }
    var li = id && document.getElementById(id); if (!li) return;
    if (li.matches('.ad-list > li')) li.querySelector('details').open = true;
    if (all.contains(li) && (all.hidden || li.closest('section').hidden)) { box.value = ''; sel.value = ''; run(true); }
    if (!li.closest('#ad-results')) li.scrollIntoView();
  }
  box.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 120); });
  box.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { clearTimeout(timer); run(); box.blur(); } });
  sel.addEventListener('change', function () { run(); });
  document.querySelector('.ad-tries').addEventListener('click', function (e) { var b = e.target.closest('[data-try]'); if (b) { box.value = b.dataset.try; sel.value = ''; run(); } });
  window.addEventListener('hashchange', fromHash);
  window.padActionRank = rank;
  fromHash();
})();
