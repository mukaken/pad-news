---
layout: post
title: "PADのアクション一覧　変数（数値・リスト・データテーブル・JSON）"
date: 2026-12-24 11:41:00 +0900
group: actions
categories: [features]
summary: "変数グループのアクションを、公式リファレンスにある36個と、まだ載っていない2個に分けて紹介します。"
sources:
  - title: "変数のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "Power Automate for desktop 2612 リリースノート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2612"
---

「変数」グループには、値を入れる、数える、並べ替える、絞り込むといった、データを扱う基本のアクションが集まっています。リストの項目もデータテーブルの行と列も、番号は 0 から始まります（Power Fx を有効にしたフローの式では 1 から）。

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。押すと大きく表示できます。「Power FX 式を実行する」には、画像がありません。

「試した設定」と「結果」は、2026年12月25日に、バージョン 2612（11.2612.152.0）で実際に動かした記録です。主な設定だけを書いています。書いてある設定で動いたことを示すもので、ほかの選択肢は、ほとんど試していません。値は試験用で、文字の値には、ファイルから変数に読み込んで渡したものもあります。この記録がないアクションは、確認が済んでいないだけで、動かないという意味ではありません。

## 変数と式

- **変数の設定**（Set variable）：変数を新しく作るか、すでにある変数の値を上書きします。
  <span class="tested"><b>試した設定：</b>値は数値 1 の変数</span>
  <span class="tested"><b>結果：</b>新しい変数に 1 が入り、型も数値のままだった。</span>
  {% include shot.html file="features/variables/21-set-variable.webp" alt="「変数の設定」の設定画面" w="658" h="402" %}
- **変数を大きくする**（Increase variable）：数値の変数に、指定した分を足します。
  <span class="tested"><b>試した設定：</b>65 に 65 を足す</span>
  <span class="tested"><b>結果：</b>130 になった。</span>
  {% include shot.html file="features/variables/17-increase-variable.webp" alt="「変数を大きくする」の設定画面" w="658" h="318" %}
- **変数を小さくする**（Decrease variable）：数値の変数から、指定した分を引きます。
  <span class="tested"><b>試した設定：</b>130 から 130 を引く</span>
  <span class="tested"><b>結果：</b>0 になった。</span>
  {% include shot.html file="features/variables/18-decrease-variable.webp" alt="「変数を小さくする」の設定画面" w="658" h="318" %}
- **Power FX 式を実行する**（Run Power Fx expression）：Power Fx の式を実行します。リストやテーブルを Collect や Patch で書き換えるときに使います。Power Fx を有効にしたフロー専用です。

## 数値

- **数値の切り捨て**（Truncate number）：整数部分だけ、または小数部分だけを取り出します。小数点以下の桁数を決めて四捨五入もできます。
  <span class="tested"><b>試した設定：</b>65、整数部分を取得（既定）</span>
  <span class="tested"><b>結果：</b>65 のままだった。小数では試していない。</span>
  {% include shot.html file="features/variables/01-truncate-number.webp" alt="「数値の切り捨て」の設定画面" w="658" h="356" %}
- **乱数の生成**（Generate random number）：最小値と最大値の間で乱数を作ります。まとめて何個も作ることや、重複を許すかどうかも選べます。
  <span class="tested"><b>試した設定：</b>0 から 100（既定）。もう1回は10個まとめて</span>
  <span class="tested"><b>結果：</b>65 と、10個の数字のリストが返った。</span>
  {% include shot.html file="features/variables/02-generate-random-number.webp" alt="「乱数の生成」の設定画面" w="618" h="418" %}

## リスト

- **新しいリストの作成**（Create new list）：空のリストを作ります。
  <span class="tested"><b>試した設定：</b>設定なし</span>
  <span class="tested"><b>結果：</b>空のリストができた。</span>
  {% include shot.html file="features/variables/16-create-new-list.webp" alt="「新しいリストの作成」の設定画面" w="658" h="314" %}
- **項目をリストに追加**（Add item to list）：リストの最後に項目を足します。リストを渡すと、中の項目をまとめて足せます。
  <span class="tested"><b>試した設定：</b>空のリストに 65</span>
  <span class="tested"><b>結果：</b>リストが [65] になった。</span>
  {% include shot.html file="features/variables/15-add-item-to-list.webp" alt="「項目をリストに追加」の設定画面" w="658" h="318" %}
- **リストから項目を削除**（Remove item from list）：番号か値を指定して項目を取り除きます。同じ値を全部消す設定もあります。
  <span class="tested"><b>試した設定：</b>インデックス（既定）で 0、2項目のリスト</span>
  <span class="tested"><b>結果：</b>残りの1項目になった。範囲外の 3 を指定すると「項目インデックスが範囲外です」のエラーになった。</span>
  {% include shot.html file="features/variables/04-remove-item-from-list.webp" alt="「リストから項目を削除」の設定画面" w="618" h="418" %}
- **リストのクリア**（Clear list）：リストの中身を空にします。
  <span class="tested"><b>試した設定：</b>20項目のリスト</span>
  <span class="tested"><b>結果：</b>空のリストになった。</span>
  {% include shot.html file="features/variables/03-clear-list.webp" alt="「リストのクリア」の設定画面" w="658" h="314" %}
- **一覧の並べ替え**（Sort list）：リストを並べ替えます。ファイルなどのリストでは、更新日時のようなプロパティを3つまで基準にできます。
  <span class="tested"><b>試した設定：</b>10個の数字のリスト</span>
  <span class="tested"><b>結果：</b>1、4、10 で始まる昇順になった。元のリストが直接変わる。</span>
  {% include shot.html file="features/variables/05-sort-list.webp" alt="「一覧の並べ替え」の設定画面" w="618" h="418" %}
- **リストのシャッフル**（Shuffle list）：項目の順番をばらばらに入れ替えます。
  <span class="tested"><b>試した設定：</b>1、4、10 と小さい順に並んだ10個の数字</span>
  <span class="tested"><b>結果：</b>15、4、33 で始まる順番に変わった。元のリストが直接変わる。</span>
  {% include shot.html file="features/variables/06-shuffle-list.webp" alt="「リストのシャッフル」の設定画面" w="658" h="314" %}
- **リストの統合**（Merge lists）：2つのリストをつないだ新しいリストを作ります。元のリストは変わりません。
  <span class="tested"><b>試した設定：</b>10項目のリストどうし（同じリスト）</span>
  <span class="tested"><b>結果：</b>20項目のリストになった。重複は残る。</span>
  {% include shot.html file="features/variables/07-merge-lists.webp" alt="「リストの統合」の設定画面" w="618" h="418" %}
- **リストを逆にする**（Reverse list）：項目の順番を逆にします。
  <span class="tested"><b>試した設定：</b>10個の数字のリスト</span>
  <span class="tested"><b>結果：</b>逆の順番になった。元のリストが直接変わる。</span>
  {% include shot.html file="features/variables/08-reverse-list.webp" alt="「リストを逆にする」の設定画面" w="658" h="314" %}
- **リストから重複する項目を削除**（Remove duplicate items from list）：同じ項目を1つだけ残します。文字のリストでは、大文字と小文字の違いを無視できます。
  <span class="tested"><b>試した設定：</b>重複がない10項目のリスト、大文字と小文字を区別（既定）</span>
  <span class="tested"><b>結果：</b>変わらなかった。重複があるリストでは試していない。</span>
  {% include shot.html file="features/variables/09-remove-duplicate-items-from-list.webp" alt="「リストから重複する項目を削除」の設定画面" w="658" h="320" %}
- **共通リスト項目の検索**（Find common list items）：2つのリストの両方にある項目を取り出します。
  <span class="tested"><b>試した設定：</b>同じ数字を含む2つのリスト</span>
  <span class="tested"><b>結果：</b>両方にある数字のリストが返った。</span>
  {% include shot.html file="features/variables/10-find-common-list-items.webp" alt="「共通リスト項目の検索」の設定画面" w="658" h="356" %}
- **リストの内容を減らす**（Subtract lists）：1つ目のリストから、2つ目にもある項目を除いた残りを取り出します。
  <span class="tested"><b>試した設定：</b>すべての項目が共通する2つのリスト</span>
  <span class="tested"><b>結果：</b>空のリストが返った。</span>
  {% include shot.html file="features/variables/11-subtract-lists.webp" alt="「リストの内容を減らす」の設定画面" w="658" h="356" %}

## データテーブル：作る・行と列を直す

- **新しいデータ テーブルを作成する**（Create new data table）：表の形のデータを、画面で中身を入れながら作ります。
  <span class="tested"><b>試した設定：</b>2行2列、セルは空</span>
  <span class="tested"><b>結果：</b>2行2列のデータテーブルができた。編集画面は1行2列から始まる。</span>
  {% include shot.html file="features/variables-data-table/01-create-new-data-table.webp" alt="「新しいデータ テーブルを作成する」の設定画面" w="658" h="314" %}
- **行をデータ テーブルに挿入する**（Insert row into data table）：最後か、指定した行の前に、行を1つ足します。
  <span class="tested"><b>試した設定：</b>2行2列の表、末尾（既定）、2項目のリスト</span>
  <span class="tested"><b>結果：</b>3行になった。元の表が直接変わる。</span>
  {% include shot.html file="features/variables-data-table/02-insert-row-into-data-table.webp" alt="「行をデータ テーブルに挿入する」の設定画面" w="618" h="418" %}
- **データ テーブルから行を削除する**（Delete row from data table）：行番号を指定して行を消します。
  <span class="tested"><b>試した設定：</b>行 0</span>
  <span class="tested"><b>結果：</b>3行が2行になった。元の表が直接変わる。</span>
  {% include shot.html file="features/variables-data-table/03-delete-row-from-data-table.webp" alt="「データ テーブルから行を削除する」の設定画面" w="618" h="418" %}
- **列をデータ テーブルに挿入する**（Insert column into data table）：最後か、指定した列の前に、列を足します。
  <span class="tested"><b>試した設定：</b>3行2列の表、末尾（既定）、列名 `0`</span>
  <span class="tested"><b>結果：</b>列が足され、あとで同じ列名を指定して消せた。元の表が直接変わる。</span>
  {% include shot.html file="features/variables-data-table/06-insert-column-into-data-table.webp" alt="「列をデータ テーブルに挿入する」の設定画面" w="618" h="418" %}
- **データ テーブルから列を削除する**（Delete column from data table）：列名か列番号を指定して列を消します。
  <span class="tested"><b>試した設定：</b>名前（既定）で列 `0` を指定</span>
  <span class="tested"><b>結果：</b>3列が2列になった。元の表が直接変わる。</span>
  {% include shot.html file="features/variables-data-table/07-delete-column-from-data-table.webp" alt="「データ テーブルから列を削除する」の設定画面" w="618" h="418" %}
- **データ テーブル項目を更新する**（Update data table item）：行と列を指定して、1つのマスの値を書き換えます。
  <span class="tested"><b>試した設定：</b>列 0、行 0</span>
  <span class="tested"><b>結果：</b>先頭のマスの値が置き換わった。</span>
  {% include shot.html file="features/variables-data-table/04-update-data-table-item.webp" alt="「データ テーブル項目を更新する」の設定画面" w="618" h="418" %}
- **データ テーブルを消去**（Clear data table）：見出しを残したまま、行を全部消します。
  <span class="tested"><b>試した設定：</b>1行2列の表</span>
  <span class="tested"><b>結果：</b>0行2列になった。列は残る。</span>
  {% include shot.html file="features/variables-data-table/10-clear-data-table.webp" alt="「データ テーブルを消去」の設定画面" w="658" h="314" %}
- **データ テーブルから空の行を削除する**（Delete empty rows from data table）：すべてのマスが空の行を取り除きます。
  <span class="tested"><b>試した設定：</b>すべてのマスが空の表</span>
  <span class="tested"><b>結果：</b>0行2列になった。元の表が直接変わる。</span>
  {% include shot.html file="features/variables-data-table/08-delete-empty-rows-from-data-table.webp" alt="「データ テーブルから空の行を削除する」の設定画面" w="658" h="314" %}
- **データ テーブルから重複行を削除する**（Delete duplicate rows from data table）：同じ内容の行を取り除きます。各列のデータ型がそろっている必要があります。
  <span class="tested"><b>試した設定：</b>空の行が2行ある表</span>
  <span class="tested"><b>結果：</b>エラーなく終わった。この時点の行数は見ていない。</span>
  {% include shot.html file="features/variables-data-table/09-delete-duplicate-rows-from-data-table.webp" alt="「データ テーブルから重複行を削除する」の設定画面" w="618" h="418" %}

## データテーブル：探す・並べ替える・合わせる

- **データ テーブル内で検索または置換する**（Find or replace in data table）：表全体か1つの列から文字を探し、必要なら置き換えます。正規表現も使え、見つかった場所が表で返ります。
  <span class="tested"><b>試した設定：</b>検索（既定）、すべての一致（既定）、文字 `0`</span>
  <span class="tested"><b>結果：</b>`p10` の中の 0 が見つかり、1行2列の表が返った。置換は試していない。</span>
  {% include shot.html file="features/variables-data-table/05-find-or-replace-in-data-table.webp" alt="「データ テーブル内で検索または置換する」の設定画面" w="618" h="656" %}
- **データ テーブルを並べ替える**（Sort data table）：1つの列を基準に、昇順か降順で並べ替えます。その列の値のデータ型がそろっていないとエラーになります。
  <span class="tested"><b>試した設定：</b>値が 3、1、2 の列、インデックス 0 で指定、昇順（既定）</span>
  <span class="tested"><b>結果：</b>1、2、3 の順になった。元の表が直接変わる。</span>
  {% include shot.html file="features/variables-data-table/11-sort-data-table.webp" alt="「データ テーブルを並べ替える」の設定画面" w="618" h="418" %}
- **フィルター データ テーブル**（Filter data table）：条件に合う行だけを新しい表に取り出します。AND の条件が OR より先に判定されます。
  <span class="tested"><b>試した設定：</b>2行3列の表、合う行がない条件</span>
  <span class="tested"><b>結果：</b>0行3列の表ができた。列を文字の `0` で指定すると、番号ではなく列名として扱われ、その名前の列がない表では「列名 `0` が存在しません」になった。</span>
  {% include shot.html file="features/variables-data-table/12-filter-data-table.webp" alt="「フィルター データ テーブル」の設定画面" w="582" h="393" %}
- **データ テーブルをマージする**（Merge data tables）：1つ目の表の下に2つ目の表をつなげます。結果は1つ目の表の変数に入り、1つ目の表そのものが変わります。列の数が違うときは、足す、無視する、エラーにする、から選びます。
  <span class="tested"><b>試した設定：</b>2行2列と、列名が違う0行2列、列を追加（既定）</span>
  <span class="tested"><b>結果：</b>1つ目の表が2行4列になった。</span>
  {% include shot.html file="features/variables-data-table/13-merge-data-tables.webp" alt="「データ テーブルをマージする」の設定画面" w="618" h="418" %}
- **データ テーブルを結合する**（Join data tables）：決めたルールで2つの表を横に結び付けます。内部、左、完全の3種類の結合があります。
  <span class="tested"><b>試した設定：</b>同じ2行3列の表どうし、Inner（既定）、列 `0` が等しい</span>
  <span class="tested"><b>結果：</b>4行6列になった。列 `0` がすべて空なので、すべての組み合わせができた。</span>
  {% include shot.html file="features/variables-data-table/14-join-data-tables.webp" alt="「データ テーブルを結合する」の設定画面" w="582" h="395" %}
- **データ テーブル列をリストに取得**（Retrieve data table column into list）：1つの列をリストとして取り出します。
  <span class="tested"><b>試した設定：</b>2行2列の表、列 0</span>
  <span class="tested"><b>結果：</b>2項目のリストが返った。</span>
  {% include shot.html file="features/variables/12-retrieve-data-table-column-into-list.webp" alt="「データ テーブル列をリストに取得」の設定画面" w="618" h="418" %}

## CSV と JSON

- **CSV テキスト変数から読み取る**（Read from CSV text variable）：CSV 形式の文字をデータテーブルに変えます。区切り文字と、1行目を見出しにするかを選べます。既定では、日付は日時、数字は数値のように、近い型に変わります。文字のまま受け取るには「CSV フィールドをテキストとして取得する」をオンにします。
  <span class="tested"><b>試した設定：</b>「データ テーブルをテキストに変換する」の結果</span>
  <span class="tested"><b>結果：</b>2列のデータテーブルになった。値が入った CSV では試していない。</span>
  {% include shot.html file="features/variables-data-table/15-read-from-csv-text-variable.webp" alt="「CSV テキスト変数から読み取る」の設定画面" w="618" h="418" %}
- **データ テーブルをテキストに変換する**（Convert data table to text）：データテーブルを CSV 形式の文字に変えます。既定では列名が入らないので、必要なら「列名を含めます」をオンにします。
  <span class="tested"><b>試した設定：</b>2行2列の空の表</span>
  <span class="tested"><b>結果：</b>カンマだけの行のテキストになった。</span>
  {% include shot.html file="features/variables-data-table/16-convert-data-table-to-text.webp" alt="「データ テーブルをテキストに変換する」の設定画面" w="618" h="418" %}
- **JSON をカスタム オブジェクトに変換**（Convert JSON to custom object）：JSON の文字を、項目名で値を取り出せる形に変えます。Web API の応答を読むときの定番です。
  <span class="tested"><b>試した設定：</b>`{"name":"apple","price":120}`</span>
  <span class="tested"><b>結果：</b>name と price を持つカスタム オブジェクトになった。</span>
  {% include shot.html file="features/variables/13-convert-json-to-custom-object.webp" alt="「JSON をカスタム オブジェクトに変換」の設定画面" w="618" h="418" %}
- **カスタム オブジェクトを JSON に変換**（Convert custom object to JSON）：カスタムオブジェクトを JSON の文字に戻します。
  <span class="tested"><b>試した設定：</b>「JSON をカスタム オブジェクトに変換」の結果</span>
  <span class="tested"><b>結果：</b>`{"name":"apple","price":120.0}` になった。元の 120 は 120.0 になる。</span>
  {% include shot.html file="features/variables/14-convert-custom-object-to-json.webp" alt="「カスタム オブジェクトを JSON に変換」の設定画面" w="618" h="418" %}

## 公式リファレンスにまだ載っていないアクション

{% include plan-line.html plan="unclear" text="公式の一覧にまだ載っていないため、料金の条件を確かめられていません。" %}

リリースノートで追加が発表されていて、Learn のアクション一覧には見当たらないものです。

- **フィルター リスト**（Filter list）：条件に合う項目だけをリストから取り出します。2605 で追加されました。
  <span class="tested"><b>試した設定：</b>[3] のリスト、0 と等しくない</span>
  <span class="tested"><b>結果：</b>[3] が残った。</span>
  {% include shot.html file="features/variables/19-filter-list.webp" alt="「フィルター リスト」の設定画面" w="618" h="418" %}
- **Power Fx 式を実行する**（Evaluate Power Fx expression）：Power Fx を有効にしていない普通のフローの中で、Power Fx の式を計算し、結果を変数に入れます。フローの書き方は変わりません。2612 で追加されました。上の「Power FX 式を実行する」（Run Power Fx expression）とは、名前が似ていますが別のアクションです。
  {% include shot.html file="features/variables/20-evaluate-power-fx-expression.webp" alt="「Power Fx 式を実行する」の設定画面" w="658" h="402" %}

変数の種類や、%で囲む式の書き方は[変数と式の記事]({{ '/features/pad-features-variables/' | relative_url }})にまとめています。

## 関連するレシピ

- [条件に合う行だけを取り出して別のシートに書く]({{ '/recipes/excel-filter-rows/' | relative_url }})
- [2つの表を突き合わせる（VLOOKUP の代わり）]({{ '/recipes/excel-lookup/' | relative_url }})
- [Excel の重複した行を取り除く]({{ '/recipes/excel-remove-duplicates/' | relative_url }})
- [担当者ごとに合計を出す]({{ '/recipes/excel-sum-group/' | relative_url }})
- [Web API を呼び出して JSON から値を取り出す]({{ '/recipes/web-api-json/' | relative_url }})

## 関連するエラー

- [変数が存在しません、初期化されていません]({{ '/errors/variable-not-found/' | relative_url }})
- [型が合わない、演算子を適用できない]({{ '/errors/type-mismatch/' | relative_url }})
- [インデックスは範囲外です]({{ '/errors/index-out-of-range/' | relative_url }})
- [列またはプロパティが見つかりません]({{ '/errors/column-not-found/' | relative_url }})
- [データ テーブルに行や値を追加できない]({{ '/errors/datatable-error/' | relative_url }})
- [JSON の解析エラー]({{ '/errors/json-error/' | relative_url }})
- [式と変数のエラーをすべて見る]({{ '/errors/#design' | relative_url }})
