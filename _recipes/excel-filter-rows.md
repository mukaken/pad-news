---
layout: post
title: "条件に合う行だけを取り出して別のシートに書く"
date: 2026-12-25 16:03:00 +0900
group: excel
categories: [recipes]
summary: "フィルター データ テーブルで行を絞り込み、新しいシートに書き出します。ループも If も使いません。"
sources:
  - title: "Excelのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "変数のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

「状態が未処理の行だけ」のような絞り込みは、アクション1つでできます。元の表は変わりません。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **Excel の起動**：対象のブックを開きます。
2. **Excel ワークシートから読み取る**：「取得」を「ワークシートに含まれる使用可能なすべての値」にし、「範囲の最初の行に列名が含まれています」をオンにします。
   {% include shot.html file="features/excel/13-read-from-excel-worksheet.webp" alt="「Excel ワークシートから読み取る」の設定画面" w="618" h="494" %}
3. **フィルター データ テーブル**：「データ テーブル」に `%ExcelData%` を入れ、「適用するフィルター」の「編集」を押します。列の名前、演算子、値を決めて保存します。結果は `%FilteredDataTable%` に入ります。
   {% include shot.html file="features/variables-data-table/12-filter-data-table.webp" alt="「フィルター データ テーブル」の設定画面" w="582" h="393" %}
4. **新しいワークシートの追加**：「新しいワークシート名」を決め、「名前を付けてワークシートを追加」を「最後のワークシート」にします。
   {% include shot.html file="features/excel/06-add-new-worksheet.webp" alt="「新しいワークシートの追加」の設定画面" w="618" h="418" %}
5. **アクティブな Excel ワークシートの設定**：4で作ったシートを名前で指定します。
6. **Excel ワークシートに書き込む**：見出しを `A1` に書きます。「書き込む値」は `%{['日付', '取引先', '金額']}%` のように、1行だけの表で渡せます。
7. **Excel ワークシートに書き込む**：「列」`A`、「行」`2` に `%FilteredDataTable%` を書き込みます。
   {% include shot.html file="features/excel/14-write-to-excel-worksheet.webp" alt="「Excel ワークシートに書き込む」の設定画面" w="618" h="468" %}
8. **Excel を閉じる**：「ドキュメントを保存」で閉じます。

## 設定のポイント

- 条件は「かつ」と「または」でつなげられます。混ぜたときは「かつ」が先に計算されます。
- 比べる値には、前に作った変数も使えます。たとえば変数 `Today` を用意しておき、`%Today%` と書きます。
- 何件残ったかは `%FilteredDataTable.RowsCount%` で分かります。0件のときだけ知らせる、という分岐に使えます。

## つまずきやすいところ

- **大文字と小文字は、最初から区別されます**。区別したくないときは「照合の大文字小文字区別」をオフにします。
- **1つの列に数値と文字が混ざっていると、型が合わないというエラーになります**。2で「詳細」の「セルの内容を取得する形式」を「プレーン テキスト」にすると、全部が文字にそろいます。ただし、数の大小は正しく比べられなくなります。
- **この手順は、表を書き込んでも見出しは入らないという前提です**。そのため、6で見出しを別に書いています。見出しが2行並んだときは、6を外し、7の「行」を `1` にします。
- **2回目に動かすと、4で止まります**。同じ名前のシートがあると追加できないためです。シート名に日付を入れるか、「すべての Excel ワークシートの取得」で先に調べます。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})

## 関連するレシピ

- [担当者ごとに合計を出す]({{ '/recipes/excel-sum-group/' | relative_url }})
- [2つの表を突き合わせる（VLOOKUP の代わり）]({{ '/recipes/excel-lookup/' | relative_url }})
- [Excel を1行ずつ処理する]({{ '/recipes/excel-loop-rows/' | relative_url }})

## 関連するエラー

- [型が合わない、演算子を適用できない]({{ '/errors/type-mismatch/' | relative_url }})
- [ワークシートが見つからない、追加や名前の変更ができない]({{ '/errors/excel-worksheet-error/' | relative_url }})
- [列またはプロパティが見つかりません]({{ '/errors/column-not-found/' | relative_url }})
