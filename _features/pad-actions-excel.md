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

## 開く・保存する・閉じる

- **Excel の起動**（Launch Excel）：空のブックか、すでにあるファイルを開きます。画面に出すか、読み取り専用にするか、アドインとマクロを読み込むかを選べます。
- **実行中の Excel に添付**（Attach to running Excel）：すでに開いているブックをつかみます。
- **Excel の保存**（Save Excel）：上書き保存か、名前を付けて保存をします。CSV など別の形式でも保存できます。
- **Excel を閉じる**（Close Excel）：ブックを閉じます。既定では保存せずに閉じるので、残したいときは設定を変えます。
- **Excel マクロの実行**（Run Excel macro）：ブックのマクロを動かします。マクロ名に続けて、引数をセミコロン区切りで渡せます。

## シート

- **新しいワークシートの追加**（Add new worksheet）：シートを先頭か末尾に足します。
- **アクティブな Excel ワークシートの取得**（Get active Excel worksheet）：今のシートの名前と番号を取得します。
- **アクティブな Excel ワークシートの設定**（Set active Excel worksheet）：名前か番号で、操作するシートを切り替えます。
- **すべての Excel ワークシートの取得**（Get all Excel worksheets）：シート名の一覧を取得します。
- **Excel ワークシートの名前を変更**（Rename Excel worksheet）：シート名を変えます。
- **Excel ワークシートをコピー**（Copy Excel worksheet）：同じブックか、開いている別のブックにシートをコピーします。
- **Excel ワークシートを削除**（Delete Excel worksheet）：シートを消します。

## 読み書き

- **Excel ワークシートから読み取る**（Read from Excel worksheet）：1つのセル、範囲、選択した部分、シート全体のどれかを読み取ります。範囲はデータテーブルになります。型どおりの値、ただの文字、見た目どおりの文字から読み取り方を選べます。
- **Excel ワークシートに書き込む**（Write to Excel worksheet）：セルに値を書きます。データテーブルを渡すと右と下へ、リストを渡すと下へ、続けて書き込みます。
- **Excel ワークシートのセルを追加**（Append cells in Excel worksheet）：すでにあるデータの下に、続けて書き足します。
- **Excel から式を読み取る**（Read formula from Excel）：セルの計算結果ではなく、数式そのものを読み取ります。
- **Excel ワークシートのセルをクリアする**（Clear cells in Excel worksheet）：セルや範囲の中身を消します。

## 選ぶ・コピーする

- **Excel ワークシート内のセルをアクティブ化**（Activate cell in Excel worksheet）：指定したセルに移動します。今のセルからの距離でも指定できます。
- **Excel ワークシート内のアクティブなセルを取得**（Get active cell on Excel worksheet）：今いるセルの行番号と列番号を取得します。
- **Excel ワークシート内のセルを選択**（Select cells in Excel worksheet）：範囲を選びます。
- **選択したセル範囲を Excel ワークシートから取得**（Get selected cell range from Excel worksheet）：選ばれている範囲の、最初と最後の行と列を取得します。
- **Excel ワークシートからセルをコピー**（Copy cells from Excel worksheet）：セルや範囲をクリップボードにコピーします。
- **Excel ワークシートにセルを貼り付け**（Paste cells to Excel worksheet）：指定したセルか、今のセルに貼り付けます。
- **Excel ワークシート内のセルを自動入力する**（Auto fill cells in Excel worksheet）：元の範囲のパターンに沿って、続きを埋めます。Excel のオートフィルと同じ動きです。

## 行・列・セルの追加と削除

- **Excel ワークシートに行を挿入**（Insert row to Excel worksheet）：指定した行の上に行を足します。
- **Excel ワークシートから行を削除**（Delete row from Excel worksheet）：指定した行を消します。
- **Excel ワークシートに列を挿入**（Insert column to Excel worksheet）：指定した列の左に列を足します。
- **Excel ワークシートから列を削除**（Delete column from Excel worksheet）：指定した列を消します。
- **Excel ワークシートから削除する**（Delete from Excel worksheet）：セルや範囲を消し、残りのセルを左か上に詰めます。
- **Excel ワークシートが含む列/行のサイズを変更する**（Resize columns or rows in Excel worksheet）：列の幅や行の高さを、自動か指定した大きさに合わせます。
- **Excel ワークシートのセルの色を設定する**（Set color of cells in Excel worksheet）：セルの背景に色を付けます。色は名前か16進数で指定し、透明を選ぶと塗りつぶしが消えます。

## 探す・並べ替える・絞り込む

- **Excel ワークシート内のセルを検索して置換する**（Find and replace cells in Excel worksheet）：文字を探し、必要なら置き換えます。見つかった場所をすべて受け取ることもできます。
- **Excel ワークシートの検索範囲**（Lookup range in Excel worksheet）：Excel の LOOKUP 関数と同じ探し方で、対応する値を取り出します。
- **Excel ワークシート内のセルを並べ替える**（Sort cells in Excel worksheet）：シート、テーブル、範囲のどれかを、いくつかの列を基準に並べ替えます。
- **Excel ワークシートのセルをフィルター処理する**（Filter cells in Excel worksheet）：列に絞り込みをかけます。複数の列を絞り込むときは、列ごとにこのアクションを並べます。
- **Excel ワークシートのフィルターをクリアする**（Clear filters in Excel worksheet）：シート全体、テーブル、特定の列の絞り込みを外します。

## 位置を調べる

- **Excel ワークシートから最初の空の列や行を取得**（Get first free column or row from Excel worksheet）：データが終わった次の、空いている列と行の番号を取得します。追記する前の定番です。
- **Excel ワークシートから列における最初の空の行を取得**（Get first free row on column from Excel worksheet）：1つの列の中で、最初に空いている行を取得します。
- **空のセルを取得**（Get empty cell）：範囲の中の空のセルを探します。最初の1つか、すべてかを選べます。
- **テーブル範囲を Excel ワークシートから取得する**（Get table range from Excel worksheet）：名前を指定したテーブルやピボットテーブルの範囲を取得します。
- **Excel ワークシートの列名を取得する**（Get column name on Excel worksheet）：列の番号を「A」「B」のような列名に変えます。
