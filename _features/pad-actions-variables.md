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
---

「変数」グループには、値を入れる、数える、並べ替える、絞り込むといった、データを扱う基本のアクションが集まっています。リストの項目もデータテーブルの行と列も、番号は 0 から始まります（Power Fx を有効にしたフローの式では 1 から）。

## 変数と式

- **変数の設定**（Set variable）：変数を新しく作るか、すでにある変数の値を上書きします。
- **変数を大きくする**（Increase variable）：数値の変数に、指定した分を足します。
- **変数を小さくする**（Decrease variable）：数値の変数から、指定した分を引きます。
- **Power FX 式を実行する**（Run Power Fx expression）：Power Fx の式を実行します。リストやテーブルを Collect や Patch で書き換えるときに使います。Power Fx を有効にしたフロー専用です。

## 数値

- **数値の切り捨て**（Truncate number）：整数部分だけ、または小数部分だけを取り出します。小数点以下の桁数を決めて四捨五入もできます。
- **乱数の生成**（Generate random number）：最小値と最大値の間で乱数を作ります。まとめて何個も作ることや、重複を許すかどうかも選べます。

## リスト

- **新しいリストの作成**（Create new list）：空のリストを作ります。
- **項目をリストに追加**（Add item to list）：リストの最後に項目を足します。リストを渡すと、中の項目をまとめて足せます。
- **リストから項目を削除**（Remove item from list）：番号か値を指定して項目を取り除きます。同じ値を全部消す設定もあります。
- **リストのクリア**（Clear list）：リストの中身を空にします。
- **一覧の並べ替え**（Sort list）：リストを並べ替えます。ファイルなどのリストでは、更新日時のようなプロパティを3つまで基準にできます。
- **リストのシャッフル**（Shuffle list）：項目の順番をばらばらに入れ替えます。
- **リストの統合**（Merge lists）：2つのリストをつないだ新しいリストを作ります。元のリストは変わりません。
- **リストを逆にする**（Reverse list）：項目の順番を逆にします。
- **リストから重複する項目を削除**（Remove duplicate items from list）：同じ項目を1つだけ残します。文字のリストでは、大文字と小文字の違いを無視できます。
- **共通リスト項目の検索**（Find common list items）：2つのリストの両方にある項目を取り出します。
- **リストの内容を減らす**（Subtract lists）：1つ目のリストから、2つ目にもある項目を除いた残りを取り出します。

## データテーブル：作る・行と列を直す

- **新しいデータ テーブルを作成する**（Create new data table）：表の形のデータを、画面で中身を入れながら作ります。
- **行をデータ テーブルに挿入する**（Insert row into data table）：最後か、指定した行の前に、行を1つ足します。
- **データ テーブルから行を削除する**（Delete row from data table）：行番号を指定して行を消します。
- **列をデータ テーブルに挿入する**（Insert column into data table）：最後か、指定した列の前に、列を足します。
- **データ テーブルから列を削除する**（Delete column from data table）：列名か列番号を指定して列を消します。
- **データ テーブル項目を更新する**（Update data table item）：行と列を指定して、1つのマスの値を書き換えます。
- **データ テーブルを消去**（Clear data table）：見出しを残したまま、行を全部消します。
- **データ テーブルから空の行を削除する**（Delete empty rows from data table）：すべてのマスが空の行を取り除きます。
- **データ テーブルから重複行を削除する**（Delete duplicate rows from data table）：同じ内容の行を取り除きます。各列のデータ型がそろっている必要があります。

## データテーブル：探す・並べ替える・合わせる

- **データ テーブル内で検索または置換する**（Find or replace in data table）：表全体か1つの列から文字を探し、必要なら置き換えます。正規表現も使え、見つかった場所が表で返ります。
- **データ テーブルを並べ替える**（Sort data table）：1つの列を基準に、昇順か降順で並べ替えます。
- **フィルター データ テーブル**（Filter data table）：条件に合う行だけを新しい表に取り出します。AND の条件が OR より先に判定されます。
- **データ テーブルをマージする**（Merge data tables）：1つ目の表の下に2つ目の表をつなげます。列が多いときは、足す、無視する、エラーにする、から選びます。
- **データ テーブルを結合する**（Join data tables）：決めたルールで2つの表を横に結び付けます。内部、左、完全の3種類の結合があります。
- **データ テーブル列をリストに取得**（Retrieve data table column into list）：1つの列をリストとして取り出します。

## CSV と JSON

- **CSV テキスト変数から読み取る**（Read from CSV text variable）：CSV 形式の文字をデータテーブルに変えます。区切り文字と、1行目を見出しにするかを選べます。
- **データ テーブルをテキストに変換する**（Convert data table to text）：データテーブルを CSV 形式の文字に変えます。
- **JSON をカスタム オブジェクトに変換**（Convert JSON to custom object）：JSON の文字を、項目名で値を取り出せる形に変えます。Web API の応答を読むときの定番です。
- **カスタム オブジェクトを JSON に変換**（Convert custom object to JSON）：カスタムオブジェクトを JSON の文字に戻します。

## 公式リファレンスにまだ載っていないアクション

リリースノートで追加が発表されていて、Learn のアクション一覧には見当たらないものです。

- **フィルター リスト**（Filter list）：条件に合う項目だけをリストから取り出します。2605 で追加されました。
- **Evaluate Power Fx expression**：Power Fx を有効にしていない普通のフローの中で、Power Fx の式を計算します。フローの書き方は変わりません。2612 で追加されました。

変数の種類や、%で囲む式の書き方は[変数と式の記事]({{ '/features/pad-features-variables/' | relative_url }})にまとめています。
