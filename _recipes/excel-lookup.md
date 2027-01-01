---
layout: post
title: "2つの表を突き合わせる（VLOOKUP の代わり）"
date: 2026-12-25 16:04:00 +0900
group: excel
categories: [recipes]
summary: "商品コードなどの共通の列を使い、データ テーブルを結合するアクションで2つの表を横につなげます。"
sources:
  - title: "Excelのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "変数のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
---

売上の一覧に、商品マスターから商品名を付ける、といった作業です。式を入れずに、PAD の中でつなげます。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **Excel の起動** と **Excel ワークシートから読み取る** で、売上の表を読み取ります。変数名を `Sales` に変えます。
2. 同じように商品マスターを読み取り、変数名を `Products` に変えます。別のブックなら、「Excel の起動」の変数名も `MasterExcel` に変えておくと、取り違えを防げます。どちらも「範囲の最初の行に列名が含まれています」をオンにします。
3. **データ テーブルを結合する**：「最初のデータ テーブル」に `%Sales%`、「2 番目のデータ テーブル」に `%Products%` を入れます。
   {% include shot.html file="features/variables-data-table/14-join-data-tables.webp" alt="「データ テーブルを結合する」の設定画面" w="582" h="395" %}
   - 「結合操作」を選びます。選び方は下の表のとおりです。
   - 「ルールを結合する」の「編集」を押し、両方の表の「商品コード」が等しい、という条件を作ります。
4. **Excel ワークシートに書き込む**：書き出し先のシートに切り替え、1行目に見出しを入れてから、「列」`A`、「行」`2` に `%JoinedDataTable%` を書き込みます。
   {% include shot.html file="features/excel/14-write-to-excel-worksheet.webp" alt="「Excel ワークシートに書き込む」の設定画面" w="618" h="468" %}
5. **Excel を閉じる**：書き出したブックは「ドキュメントを保存」で閉じます。商品マスターを別のブックで開いたときは、もう1つ置いて、`%MasterExcel%` を「ドキュメントを保存しない」で閉じます。

## 結合操作の選び方

| 選択肢 | 残る行 | 使う場面 |
|---|---|---|
| Inner（既定） | 両方の表にある行だけ | 一致したものだけが欲しい |
| Left | 最初の表の全部の行 | VLOOKUP と同じように使いたい |
| Full | どちらかにある行の全部 | 片方にしかないものを探したい |

## つまずきやすいところ

- **既定の Inner では、マスターにない商品の行が消えます**。件数が減っていないか、`%Sales.RowsCount%` と `%JoinedDataTable.RowsCount%` を比べます。
- **数値の `1001` と文字の `1001` は、同じ値と見なされないことがあります**。両方の表を同じ「セルの内容を取得する形式」で読み取ってそろえます。
- **マスターに同じコードが2行あると、売上の行も2倍になります**。先に重複を取り除いておきます。
- 両方の表に同じ名前の列があるとき、結果の列名がどうなるかは公式の説明にありません。一度動かして、変数の中身を確かめてください。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})

## 関連するレシピ

- [条件に合う行だけを取り出して別のシートに書く]({{ '/recipes/excel-filter-rows/' | relative_url }})
- [Excel の重複した行を取り除く]({{ '/recipes/excel-remove-duplicates/' | relative_url }})
- [Excel の日付や金額を思ったとおりの形で読み取る]({{ '/recipes/excel-date-format/' | relative_url }})

## 関連するエラー

- [列またはプロパティが見つかりません]({{ '/errors/column-not-found/' | relative_url }})
