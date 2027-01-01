---
layout: post
title: "PADのアクション一覧　テキストと日時"
date: 2026-12-24 11:52:00 +0900
group: actions
categories: [features]
summary: "文字の切り出し、置き換え、分割、形式の変換と、日付の計算をするアクション22個を紹介します。"
sources:
  - title: "テキストのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "日時のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/datetime"
---

データを整えるときに欠かせないグループです。正規表現は .NET の書き方に従います。文字の位置は 0 から数えます。

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。押すと大きく表示できます。

「試した設定」と「結果」は、2026年12月25日に、バージョン 2612（11.2612.152.0）で実際に動かした記録です。主な設定だけを書いています。書いてある設定で動いたことを示すもので、ほかの選択肢は、ほとんど試していません。値は試験用で、文字の値には、ファイルから変数に読み込んで渡したものもあります。この記録がないアクションは、確認が済んでいないだけで、動かないという意味ではありません。

## 文字を取り出す・探す（Text）

- **サブテキストの取得**（Get subtext）：位置と長さを指定して、文字の一部を取り出します。
  <span class="tested"><b>試した設定：</b>`2026/12/25`、テキストの先頭から8文字</span>
  <span class="tested"><b>結果：</b>`2026/12/` が返った。</span>
  {% include shot.html file="features/text/02-get-subtext.webp" alt="「サブテキストの取得」の設定画面" w="582" h="476" %}
- **テキストを切り抜く**（Crop text）：目印の文字の前、後ろ、2つの目印の間を取り出します。
  <span class="tested"><b>試した設定：</b>`2026/12/25`、指定した文字の前（既定）、終了フラグ `12`</span>
  <span class="tested"><b>結果：</b>`2026/` と、見つかったことを示す True が返った。</span>
  {% include shot.html file="features/text/04-crop-text.webp" alt="「テキストを切り抜く」の設定画面" w="620" h="429" %}
- **テキストの解析**（Parse text）：文字や正規表現に合う場所を探し、位置と一致した文字を返します。見つからないと位置は -1 になります。
  <span class="tested"><b>試した設定：</b>`h0^4rtn06186935` から `06186935` を探す、最初の1つだけ</span>
  <span class="tested"><b>結果：</b>位置 7 が返った。</span>
  {% include shot.html file="features/text/15-parse-text.webp" alt="「テキストの解析」の設定画面" w="582" h="523" %}
- **エンティティをテキストで認識する**（Recognize entities in text）：日付、金額、メールアドレス、URL などから種類を選び、文章の中から見つけて表にします。対応している言語は14ですが、種類によっては使えない言語があります。
  <span class="tested"><b>試した設定：</b>`2026/12/25`、種類は日時、言語は英語（既定）</span>
  <span class="tested"><b>結果：</b>1行2列の表になり、値は `12/25/2026 12:00:00 AM` だった。</span>
  {% include shot.html file="features/text/18-recognize-entities-in-text.webp" alt="「エンティティをテキストで認識する」の設定画面" w="620" h="445" %}

## 文字を整える・変える

- **テキストを整える**（Trim text）：前後の余分な空白を取り除きます。
  <span class="tested"><b>試した設定：</b>`h0^4rtn`、先頭と末尾の空白文字（既定）</span>
  <span class="tested"><b>結果：</b>空白がない文字なので、変わらなかった。空白が消えるところは見ていない。</span>
  {% include shot.html file="features/text/05-trim-text.webp" alt="「テキストを整える」の設定画面" w="620" h="335" %}
- **テキストをパディング**（Pad text）：決めた長さになるまで文字を足します。「1」を「001」にするようなときに使います。
  <span class="tested"><b>試した設定：</b>`h0^4rtn`（7文字）、左（既定）、詰める文字 `06186935`、合計長 10（既定）</span>
  <span class="tested"><b>結果：</b>`061h0^4rtn` になった。足りない3文字だけ、詰める文字の先頭から使われる。</span>
  {% include shot.html file="features/text/03-pad-text.webp" alt="「テキストをパディング」の設定画面" w="620" h="429" %}
- **テキストを置換する**（Replace text）：見つかった文字をすべて置き換えます。正規表現も使えます。
  <span class="tested"><b>試した設定：</b>`h0^4rtn06186935` の `06186935` を `h0^4rtn` に</span>
  <span class="tested"><b>結果：</b>`h0^4rtnh0^4rtn` になった。</span>
  {% include shot.html file="features/text/16-replace-text.webp" alt="「テキストを置換する」の設定画面" w="620" h="570" %}
- **テキストの文字の大きさを変更**（Change text case）：大文字、小文字、単語の先頭だけ大文字、文の先頭だけ大文字に変えます。
  <span class="tested"><b>試した設定：</b>`h0^4rtn`、大文字（既定）</span>
  <span class="tested"><b>結果：</b>`H0^4RTN` になった。</span>
  {% include shot.html file="features/text/07-change-text-case.webp" alt="「テキストの文字の大きさを変更」の設定画面" w="620" h="335" %}
- **テキストを反転**（Reverse text）：文字の並びを逆にします。
  <span class="tested"><b>試した設定：</b>`h0^4rtn`</span>
  <span class="tested"><b>結果：</b>`ntr4^0h` になった。</span>
  {% include shot.html file="features/text/06-reverse-text.webp" alt="「テキストを反転」の設定画面" w="620" h="295" %}
- **テキストに行を追加**（Append line to text）：文字の最後に新しい行を足します。
  <span class="tested"><b>試した設定：</b>`h0^4rtn` に `06186935` を足す</span>
  <span class="tested"><b>結果：</b>2行のテキストになった。</span>
  {% include shot.html file="features/text/01-append-line-to-text.webp" alt="「テキストに行を追加」の設定画面" w="620" h="335" %}
- **テキストの結合**（Join text）：リストの項目を、区切り文字でつないで1つの文字にします。
  <span class="tested"><b>試した設定：</b>`h0^4rtn` と `06186935` のリスト、区切り記号なし（既定）</span>
  <span class="tested"><b>結果：</b>`h0^4rtn06186935` になった。</span>
  {% include shot.html file="features/text/13-join-text.webp" alt="「テキストの結合」の設定画面" w="582" h="393" %}
- **テキストの分割**（Split text）：区切り文字や正規表現で分けて、リストにします。
  <span class="tested"><b>試した設定：</b>2行のテキスト、標準の区切り記号で「新しい行」</span>
  <span class="tested"><b>結果：</b>2項目のリストになった。</span>
  {% include shot.html file="features/text/14-split-text.webp" alt="「テキストの分割」の設定画面" w="582" h="429" %}
- **正規表現のエスケープ テキスト**（Escape text for regular expression）：正規表現で特別な意味を持つ記号を、ただの文字として扱えるようにします。
  <span class="tested"><b>試した設定：</b>`UzED^IM`</span>
  <span class="tested"><b>結果：</b>`UzED\^IM` になった。</span>
  {% include shot.html file="features/text/17-escape-text-for-regular-expression.webp" alt="「正規表現のエスケープ テキスト」の設定画面" w="620" h="295" %}
- **ランダム テキストの作成**（Create random text）：大文字、小文字、数字、記号を組み合わせた文字を作ります。仮のパスワード作りなどに使えます。
  <span class="tested"><b>試した設定：</b>全種類の文字で6〜10文字（既定）。もう1回は数字だけ</span>
  <span class="tested"><b>結果：</b>`h0^4rtn` と `06186935` ができた。</span>
  {% include shot.html file="features/text/12-create-random-text.webp" alt="「ランダム テキストの作成」の設定画面" w="620" h="523" %}
- **HTML コンテンツを作成**（Create HTML content）：書式や画像、表の入った HTML を画面で作ります。メールの本文に使うのが主な目的です。
  <span class="tested"><b>試した設定：</b>エディターは空のまま</span>
  <span class="tested"><b>結果：</b>`<br>` が返った。文字を入れた場合は試していない。</span>
  {% include shot.html file="features/text/19-create-html-content.webp" alt="「HTML コンテンツを作成」の設定画面" w="619" h="528" %}

## 数値・日時との変換

- **テキストを数値に変換**（Convert text to number）：数字の文字を、計算できる数値に変えます。
  <span class="tested"><b>試した設定：</b>`06186935`</span>
  <span class="tested"><b>結果：</b>数値の 6186935 になった。先頭の 0 は消える。</span>
  {% include shot.html file="features/text/08-convert-text-to-number.webp" alt="「テキストを数値に変換」の設定画面" w="582" h="393" %}
- **数値をテキストに変換**（Convert number to text）：小数点以下の桁数や3桁区切りを決めて、数値を文字に変えます。既定は小数点以下2桁、3桁区切りありなので、番号などをそのまま文字にしたいときは変えておきます。
  <span class="tested"><b>試した設定：</b>6186935、小数点以下2桁、桁区切りあり（既定）</span>
  <span class="tested"><b>結果：</b>`6,186,935.00` になった。</span>
  {% include shot.html file="features/text/09-convert-number-to-text.webp" alt="「数値をテキストに変換」の設定画面" w="620" h="382" %}
- **テキスト値を日時の値に変換**（Convert text to datetime）：文字を日時に変えます。`yyyyMMdd` のように元の形を指定できます。
  <span class="tested"><b>試した設定：</b>`2026/12/25`、カスタム書式はオフ（既定）</span>
  <span class="tested"><b>結果：</b>`2026/12/25 0:00:00` の日時になった。</span>
  {% include shot.html file="features/text/10-convert-text-to-datetime.webp" alt="「テキスト値を日時の値に変換」の設定画面" w="582" h="393" %}
- **日時の値をテキスト値に変換**（Convert datetime to text）：日時を好きな形の文字に変えます。ファイル名に日付を付けるときの定番です。
  <span class="tested"><b>試した設定：</b>今の日時、標準の短い日付形式（既定）</span>
  <span class="tested"><b>結果：</b>`2026/12/25` になった。</span>
  {% include shot.html file="features/text/11-convert-datetime-to-text.webp" alt="「日時の値をテキスト値に変換」の設定画面" w="620" h="401" %}

## 日時（Date time）

- **現在の日時を取得**（Get current date and time）：今の日時か、今日の日付だけを取得します。タイムゾーンも選べます。
  <span class="tested"><b>試した設定：</b>現在の日時、システム タイム ゾーン（既定）</span>
  <span class="tested"><b>結果：</b>`2026/12/25 15:24` 台の日時が返った。</span>
  {% include shot.html file="features/date-time/03-get-current-date-and-time.webp" alt="「現在の日時を取得」の設定画面" w="582" h="393" %}
- **加算する日時**（Add to datetime）：日時に秒、分、時間、日、月、年を足します。マイナスの数で引き算になります。
  <span class="tested"><b>試した設定：</b>今の日時に 12、単位は秒（既定）</span>
  <span class="tested"><b>結果：</b>12秒後の日時になった。</span>
  {% include shot.html file="features/date-time/01-add-to-datetime.webp" alt="「加算する日時」の設定画面" w="582" h="393" %}
- **日付の減算**（Subtract dates）：2つの日時の差を、日、時間、分、秒のどれかで求めます。「元となる日付」から「日付の減算」の日時を引くので、ふつうは後の日時を「元となる日付」に入れます。
  <span class="tested"><b>試した設定：</b>12秒違いの2つの日時、単位は日（既定）</span>
  <span class="tested"><b>結果：</b>`0.0001388888888` で始まる数値になった（12秒を日で表した値）。</span>
  {% include shot.html file="features/date-time/02-subtract-dates.webp" alt="「日付の減算」の設定画面" w="620" h="382" %}

## 関連するレシピ

- [文章の中から電話番号や請求番号を抜き出す]({{ '/recipes/text-regex-extract/' | relative_url }})
- [余分な空白や改行を取り除く]({{ '/recipes/text-cleanup/' | relative_url }})
- [番号を0で埋める・金額をコンマ区切りにする]({{ '/recipes/text-number-format/' | relative_url }})
- [「2026年12月25日」のような文字を日付に変える]({{ '/recipes/date-from-text/' | relative_url }})
- [今月の月初と月末の日付を求める]({{ '/recipes/date-month-range/' | relative_url }})
- [土日と祝日にはフローを動かさない]({{ '/recipes/date-skip-holiday/' | relative_url }})

## 関連するエラー

- [テキストを有効な数値に変換できません]({{ '/errors/number-convert/' | relative_url }})
- [指定されたテキスト値を有効な datetime に変換できません]({{ '/errors/datetime-convert/' | relative_url }})
- [正規表現が有効ではありません]({{ '/errors/regex-invalid/' | relative_url }})
- [開始インデックスまたは長さが範囲外です]({{ '/errors/subtext-range/' | relative_url }})
- [型が合わない、演算子を適用できない]({{ '/errors/type-mismatch/' | relative_url }})
