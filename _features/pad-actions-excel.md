---
layout: post
title: "PADのアクション一覧　Excel（41個）"
date: 2026-12-24 11:48:00 +0900
group: actions
categories: [features]
summary: "ブックを開く、読み書きする、行や列を直す、並べ替える、マクロを動かすなど、Excel グループのアクション41個を全部紹介します。"
sources:
  - title: "Excelのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
---

PAD でいちばんアクションの数が多いグループです。最初に「Excel の起動」か「実行中の Excel に添付」でブックをつかみ、できた変数をあとのアクションに渡します。行と列の番号は 1 から始まります。

OneDrive や SharePoint と同期しているフォルダーのブックでは、「見つからない」エラーになるなど、フローが失敗することがあります。公式では、手元にコピーして作業し、終わったら同期フォルダーのファイルと置き換える方法が案内されています。

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。押すと大きく表示できます。

## 開く・保存する・閉じる

- **Excel の起動**（Launch Excel）：空のブックか、すでにあるファイルを開きます。画面に出すか、読み取り専用にするか、アドインとマクロを読み込むかを選べます。
  {% include shot.html file="features/excel/01-launch-excel.webp" alt="「Excel の起動」の設定画面" w="618" h="418" %}
- **実行中の Excel に添付**（Attach to running Excel）：すでに開いているブックをつかみます。
  {% include shot.html file="features/excel/02-attach-to-running-excel.webp" alt="「実行中の Excel に添付」の設定画面" w="618" h="418" %}
- **Excel の保存**（Save Excel）：上書き保存か、名前を付けて保存をします。CSV など別の形式でも保存できます。
  {% include shot.html file="features/excel/03-save-excel.webp" alt="「Excel の保存」の設定画面" w="618" h="418" %}
- **Excel を閉じる**（Close Excel）：ブックを閉じます。既定では保存せずに閉じるので、残したいときは設定を変えます。
  {% include shot.html file="features/excel/04-close-excel.webp" alt="「Excel を閉じる」の設定画面" w="618" h="418" %}
- **Excel マクロの実行**（Run Excel macro）：ブックのマクロを動かします。マクロ名に続けて、引数をセミコロン区切りで渡せます。
  {% include shot.html file="features/excel/05-run-excel-macro.webp" alt="「Excel マクロの実行」の設定画面" w="618" h="418" %}

## シート

- **新しいワークシートの追加**（Add new worksheet）：シートを先頭か末尾に足します。
  {% include shot.html file="features/excel/06-add-new-worksheet.webp" alt="「新しいワークシートの追加」の設定画面" w="618" h="418" %}
- **アクティブな Excel ワークシートの取得**（Get active Excel worksheet）：今のシートの名前と番号を取得します。
  {% include shot.html file="features/excel/07-get-active-excel-worksheet.webp" alt="「アクティブな Excel ワークシートの取得」の設定画面" w="618" h="418" %}
- **アクティブな Excel ワークシートの設定**（Set active Excel worksheet）：名前か番号で、操作するシートを切り替えます。
  {% include shot.html file="features/excel/08-set-active-excel-worksheet.webp" alt="「アクティブな Excel ワークシートの設定」の設定画面" w="618" h="418" %}
- **すべての Excel ワークシートの取得**（Get all Excel worksheets）：シート名の一覧を取得します。
  {% include shot.html file="features/excel/09-get-all-excel-worksheets.webp" alt="「すべての Excel ワークシートの取得」の設定画面" w="618" h="418" %}
- **Excel ワークシートの名前を変更**（Rename Excel worksheet）：シート名を変えます。
  {% include shot.html file="features/excel/10-rename-excel-worksheet.webp" alt="「Excel ワークシートの名前を変更」の設定画面" w="618" h="418" %}
- **Excel ワークシートをコピー**（Copy Excel worksheet）：同じブックか、開いている別のブックにシートをコピーします。
  {% include shot.html file="features/excel/11-copy-excel-worksheet.webp" alt="「Excel ワークシートをコピー」の設定画面" w="618" h="518" %}
- **Excel ワークシートを削除**（Delete Excel worksheet）：シートを消します。
  {% include shot.html file="features/excel/12-delete-excel-worksheet.webp" alt="「Excel ワークシートを削除」の設定画面" w="618" h="418" %}

## 読み書き

- **Excel ワークシートから読み取る**（Read from Excel worksheet）：1つのセル、範囲、選択した部分、シート全体のどれかを読み取ります。範囲はデータテーブルになります。読み取り方は「入力された値」（値の型のまま）、「プレーン テキスト」、「書式設定されたテキスト値」の3つから選べます。「書式設定されたテキスト値」でも、1つのセルだけを読むときは、文字ではなく日付や数値などの型で入ります。「プレーン テキスト」は見えているとおりに読むので、列の幅が足りずに「###」と表示されているセルは「###」になります。
  {% include shot.html file="features/excel/13-read-from-excel-worksheet.webp" alt="「Excel ワークシートから読み取る」の設定画面" w="618" h="494" %}
- **Excel ワークシートに書き込む**（Write to Excel worksheet）：セルに値を書きます。データテーブルを渡すと右と下へ、リストを渡すと下へ、続けて書き込みます。書き込む範囲にデータがあると上書きします。
  {% include shot.html file="features/excel/14-write-to-excel-worksheet.webp" alt="「Excel ワークシートに書き込む」の設定画面" w="618" h="468" %}
- **Excel ワークシートのセルを追加**（Append cells in Excel worksheet）：すでにあるデータの下に、続けて書き足します。
  {% include shot.html file="features/excel/15-append-cells.webp" alt="「Excel ワークシートのセルを追加」の設定画面" w="618" h="418" %}
- **Excel から式を読み取る**（Read formula from Excel）：セルの計算結果ではなく、数式そのものを読み取ります。
  {% include shot.html file="features/excel/16-read-formula-from-excel.webp" alt="「Excel から式を読み取る」の設定画面" w="618" h="456" %}
- **Excel ワークシートのセルをクリアする**（Clear cells in Excel worksheet）：セルや範囲の中身を消します。
  {% include shot.html file="features/excel/17-clear-cells.webp" alt="「Excel ワークシートのセルをクリアする」の設定画面" w="618" h="518" %}

## 選ぶ・コピーする

- **Excel ワークシート内のセルをアクティブ化**（Activate cell in Excel worksheet）：指定したセルに移動します。今のセルからの距離でも指定できます。
  {% include shot.html file="features/excel/18-activate-cell.webp" alt="「Excel ワークシート内のセルをアクティブ化」の設定画面" w="618" h="418" %}
- **Excel ワークシート内のアクティブなセルを取得**（Get active cell on Excel worksheet）：今いるセルの行番号と列番号を取得します。
  {% include shot.html file="features/excel/19-get-active-cell.webp" alt="「Excel ワークシート内のアクティブなセルを取得」の設定画面" w="618" h="418" %}
- **Excel ワークシート内のセルを選択**（Select cells in Excel worksheet）：範囲を選びます。
  {% include shot.html file="features/excel/20-select-cells.webp" alt="「Excel ワークシート内のセルを選択」の設定画面" w="618" h="518" %}
- **選択したセル範囲を Excel ワークシートから取得**（Get selected cell range from Excel worksheet）：選ばれている範囲の、最初と最後の行と列を取得します。
  {% include shot.html file="features/excel/21-get-selected-cell-range.webp" alt="「選択したセル範囲を Excel ワークシートから取得」の設定画面" w="618" h="418" %}
- **Excel ワークシートからセルをコピー**（Copy cells from Excel worksheet）：セルや範囲をクリップボードにコピーします。
  {% include shot.html file="features/excel/22-copy-cells.webp" alt="「Excel ワークシートからセルをコピー」の設定画面" w="618" h="418" %}
- **Excel ワークシートにセルを貼り付け**（Paste cells to Excel worksheet）：指定したセルか、今のセルに貼り付けます。
  {% include shot.html file="features/excel/23-paste-cells.webp" alt="「Excel ワークシートにセルを貼り付け」の設定画面" w="618" h="418" %}
- **Excel ワークシート内のセルを自動入力する**（Auto fill cells in Excel worksheet）：元の範囲のパターンに沿って、続きを埋めます。Excel のオートフィルと同じ動きです。
  {% include shot.html file="features/excel/24-auto-fill-cells.webp" alt="「Excel ワークシート内のセルを自動入力する」の設定画面" w="618" h="418" %}

## 行・列・セルの追加と削除

- **Excel ワークシートに行を挿入**（Insert row to Excel worksheet）：指定した行の上に行を足します。
  {% include shot.html file="features/excel/25-insert-row.webp" alt="「Excel ワークシートに行を挿入」の設定画面" w="618" h="418" %}
- **Excel ワークシートから行を削除**（Delete row from Excel worksheet）：指定した行を消します。
  {% include shot.html file="features/excel/26-delete-row.webp" alt="「Excel ワークシートから行を削除」の設定画面" w="618" h="418" %}
- **Excel ワークシートに列を挿入**（Insert column to Excel worksheet）：指定した列の左に列を足します。
  {% include shot.html file="features/excel/27-insert-column.webp" alt="「Excel ワークシートに列を挿入」の設定画面" w="618" h="418" %}
- **Excel ワークシートから列を削除**（Delete column from Excel worksheet）：指定した列を消します。
  {% include shot.html file="features/excel/28-delete-column.webp" alt="「Excel ワークシートから列を削除」の設定画面" w="618" h="418" %}
- **Excel ワークシートから削除する**（Delete from Excel worksheet）：セルや範囲を消し、残りのセルを左か上に詰めます。
  {% include shot.html file="features/excel/29-delete-from-excel-worksheet.webp" alt="「Excel ワークシートから削除する」の設定画面" w="618" h="468" %}
- **Excel ワークシートが含む列/行のサイズを変更する**（Resize columns or rows in Excel worksheet）：列の幅や行の高さを、自動か指定した大きさに合わせます。
  {% include shot.html file="features/excel/30-resize-columns-or-rows.webp" alt="「Excel ワークシートが含む列/行のサイズを変更する」の設定画面" w="618" h="468" %}
- **Excel ワークシートのセルの色を設定する**（Set color of cells in Excel worksheet）：セルの背景に色を付けます。色は名前か16進数で指定し、透明を選ぶと塗りつぶしが消えます。
  {% include shot.html file="features/excel/31-set-color-of-cells.webp" alt="「Excel ワークシートのセルの色を設定する」の設定画面" w="618" h="490" %}

## 探す・並べ替える・絞り込む

- **Excel ワークシート内のセルを検索して置換する**（Find and replace cells in Excel worksheet）：文字を探し、必要なら置き換えます。既定では最初に見つかった1つだけが対象です。「すべての一致」をオンにすると、全部を置き換えたり、見つかった場所をすべて受け取ったりできます。
  {% include shot.html file="features/excel/32-find-and-replace-cells.webp" alt="「Excel ワークシート内のセルを検索して置換する」の設定画面" w="618" h="606" %}
- **Excel ワークシートの検索範囲**（Lookup range in Excel worksheet）：Excel の LOOKUP 関数と同じ探し方で、対応する値を取り出します。
  {% include shot.html file="features/excel/33-lookup-range.webp" alt="「Excel ワークシートの検索範囲」の設定画面" w="618" h="556" %}
- **Excel ワークシート内のセルを並べ替える**（Sort cells in Excel worksheet）：シート、テーブル、範囲のどれかを、いくつかの列を基準に並べ替えます。
  {% include shot.html file="features/excel/34-sort-cells.webp" alt="「Excel ワークシート内のセルを並べ替える」の設定画面" w="618" h="418" %}
- **Excel ワークシートのセルをフィルター処理する**（Filter cells in Excel worksheet）：列に絞り込みをかけます。複数の列を絞り込むときは、列ごとにこのアクションを並べます。そのときは、どのアクションでも同じ対象（シート、テーブル、範囲）を指定します。範囲が違うと、前の絞り込みが消えて新しいものだけになります。
  {% include shot.html file="features/excel/35-filter-cells.webp" alt="「Excel ワークシートのセルをフィルター処理する」の設定画面" w="618" h="418" %}
- **Excel ワークシートのフィルターをクリアする**（Clear filters in Excel worksheet）：シート全体、テーブル、特定の列の絞り込みを外します。
  {% include shot.html file="features/excel/36-clear-filters.webp" alt="「Excel ワークシートのフィルターをクリアする」の設定画面" w="618" h="418" %}

## 位置を調べる

- **Excel ワークシートから最初の空の列や行を取得**（Get first free column or row from Excel worksheet）：データが終わった次の、空いている列と行の番号を取得します。追記する前の定番です。
  {% include shot.html file="features/excel/37-get-first-free-column-or-row.webp" alt="「Excel ワークシートから最初の空の列や行を取得」の設定画面" w="618" h="418" %}
- **Excel ワークシートから列における最初の空の行を取得**（Get first free row on column from Excel worksheet）：1つの列の中で、最初に空いている行を取得します。
  {% include shot.html file="features/excel/38-get-first-free-row-on-column.webp" alt="「Excel ワークシートから列における最初の空の行を取得」の設定画面" w="618" h="418" %}
- **空のセルを取得**（Get empty cell）：範囲の中の空のセルを探します。最初の1つか、すべてかを選べます。
  {% include shot.html file="features/excel/39-get-empty-cell.webp" alt="「空のセルを取得」の設定画面" w="618" h="506" %}
- **テーブル範囲を Excel ワークシートから取得する**（Get table range from Excel worksheet）：名前を指定したテーブルやピボットテーブルの範囲を取得します。
  {% include shot.html file="features/excel/40-get-table-range.webp" alt="「テーブル範囲を Excel ワークシートから取得する」の設定画面" w="618" h="418" %}
- **Excel ワークシートの列名を取得する**（Get column name on Excel worksheet）：列の番号を「A」「B」のような列名に変えます。
  {% include shot.html file="features/excel/41-get-column-name.webp" alt="「Excel ワークシートの列名を取得する」の設定画面" w="658" h="314" %}
