---
layout: post
title: "担当者ごとに合計を出す"
date: 2026-12-25 16:10:00 +0900
group: excel
categories: [recipes]
summary: "担当者の一覧を重複なしで作り、1人ずつ絞り込んで金額を足します。SQL で一度に出す方法も紹介します。"
sources:
  - title: "Excelのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "変数のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "データベースのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/database"
  - title: "Excel のファイルに SQL を実行する（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/sql-queries-excel"
---

ピボットテーブルや SUMIF でしている集計を、フローの中で行います。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **Excel の起動** でブックを開き、**Excel ワークシートから読み取る** で表を見出しありで読み取ります。
2. **データ テーブル列をリストに取得**：「列名またはインデックス」に `担当者` を入れます。
   {% include shot.html file="features/variables/12-retrieve-data-table-column-into-list.webp" alt="「データ テーブル列をリストに取得」の設定画面" w="618" h="418" %}
3. **リストから重複する項目を削除**：`%ColumnAsList%` を指定します。
4. **For each**：`%ColumnAsList%` を1つずつ処理します。「保存先」の変数名を `Person` に変えます。
   1. **フィルター データ テーブル**：`担当者` が `%Person%` と等しい行に絞り込みます。
      {% include shot.html file="features/variables-data-table/12-filter-data-table.webp" alt="「フィルター データ テーブル」の設定画面" w="582" h="393" %}
   2. **変数の設定**：変数 `Total` に `0` を入れます。
   3. **For each**：`%FilteredDataTable%` を1行ずつ処理します。変数名を `Row` に変え、中に **変数を大きくする** を置きます。「変数名」に `%Total%`、「大きくする数値」に `%Row['金額']%` を入れます。
      {% include shot.html file="features/variables/17-increase-variable.webp" alt="「変数を大きくする」の設定画面" w="658" h="318" %}
   4. **アクティブな Excel ワークシートの設定** で結果のシートに切り替え、**Excel ワークシートから最初の空の列や行を取得** で書き込む行を調べます。`%Person%` を「列」`A`、`%Total%` を「列」`B` に、どちらも「行」`%FirstFreeRow%` で書き込みます。結果のシートの1行目には、見出しを入れておきます。
5. **Excel を閉じる**：「Excel を閉じる前」を「ドキュメントを保存」に変えます。

## SQL で一度に出す

行数が多いときは、ブックをデータベースのように扱う方法もあります。

1. **SQL 接続を開く**：「接続文字列」に次を入れます。`%ExcelFile%` はブックのフル パスです。
   {% include shot.html file="features/database/01-open-sql-connection.webp" alt="「SQL 接続を開く」の設定画面" w="582" h="393" %}

   ```
   Provider=Microsoft.ACE.OLEDB.12.0;Data Source=%ExcelFile%;Extended Properties="Excel 12.0 Xml;HDR=YES";
   ```

2. **SQL ステートメントの実行**：「SQL ステートメント」に次を入れます。結果は `%QueryResult%` に入ります。
   {% include shot.html file="features/database/02-execute-sql-statement.webp" alt="「SQL ステートメントの実行」の設定画面" w="582" h="543" %}

   ```sql
   SELECT [担当者], SUM([金額]) AS [合計] FROM [Sheet1$] GROUP BY [担当者]
   ```

   `Sheet1` は実際のシート名に変えます。後ろの `$` は残します。1行目が列の名前として使われます。

3. **SQL 接続を閉じる** を置きます。

この方法には、Microsoft 365 Access Runtime のインストールが必要です。パスワード付きのブックは開けません。

## つまずきやすいところ

- **4-2 で `Total` を 0 に戻す位置は、外側のループの中です**。外に置くと、前の人の合計に足し続けます。
- **ループを2つ重ねるときは、分かる変数名に変えておきます**。同じ名前だと、内側のループが外側の値を上書きし、4-4 で担当者の名前を正しく書けません。
- **「大きくする数値」に文字が入るとエラーになります**。金額の列に `-` や空白がないかを確かめます。「入力された値」で読み取るのが基本です。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})
- [PADのアクション一覧　Word・Access・データベース]({{ '/features/pad-actions-word-access-database/' | relative_url }})

## 関連するレシピ

- [条件に合う行だけを取り出して別のシートに書く]({{ '/recipes/excel-filter-rows/' | relative_url }})
- [Excel の重複した行を取り除く]({{ '/recipes/excel-remove-duplicates/' | relative_url }})
- [Excel の最後の行の下に1行追記する]({{ '/recipes/excel-append-row/' | relative_url }})

## 関連するエラー

- [型が合わない、演算子を適用できない]({{ '/errors/type-mismatch/' | relative_url }})
- [SQL ステートメントでエラーが発生しました]({{ '/errors/sql-statement-error/' | relative_url }})
- [データ ソースに接続できません]({{ '/errors/db-connect-failed/' | relative_url }})
