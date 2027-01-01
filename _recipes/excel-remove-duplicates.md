---
layout: post
title: "Excel の重複した行を取り除く"
date: 2026-12-25 16:05:00 +0900
group: excel
categories: [recipes]
summary: "全部の列が同じ行を消す方法と、社員番号などの1つの列だけで重複を調べる方法です。"
sources:
  - title: "Excelのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "変数のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

「行全体が同じ」ものを消すのか、「番号が同じ」ものを消すのかで、使うアクションが変わります。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 行全体が同じものを消す

1. **Excel の起動** で表のブックを開き、**Excel ワークシートから読み取る** で「ワークシートに含まれる使用可能なすべての値」を、見出しありで読み取ります。
2. **変数の設定**：変数 `LastRow` に `%ExcelData.RowsCount + 1%` を入れます。重複を消す前の、最後の行の番号です（見出しが1行目の場合）。
3. **データ テーブルから重複行を削除する**：「データ テーブル」に `%ExcelData%` を入れます。新しい変数はできず、`%ExcelData%` の中身が変わります。
   {% include shot.html file="features/variables-data-table/09-delete-duplicate-rows-from-data-table.webp" alt="「データ テーブルから重複行を削除する」の設定画面" w="618" h="418" %}
4. **Excel ワークシートのセルをクリアする**：「先頭列」`A`、「先頭行」`2`、「最終列」に表の右端の列、「最終行」に `%LastRow%` を入れ、見出しより下を空にします。
   {% include shot.html file="features/excel/17-clear-cells.webp" alt="「Excel ワークシートのセルをクリアする」の設定画面" w="618" h="518" %}
5. **Excel ワークシートに書き込む**：「列」`A`、「行」`2` に `%ExcelData%` を書き込みます。
6. **Excel を閉じる**：「ドキュメントを保存」で閉じます。

## 1つの列だけで調べる

社員番号が同じ行のうち、最初の1行だけを残し、別のシートに書き出す例です。先に、上の1と同じように表を見出しありで読み取ります。書き出し先のシートは1行目に見出しを入れて用意し、**アクティブな Excel ワークシートの設定** で切り替えておきます。

1. **データ テーブル列をリストに取得**：「列名またはインデックス」に `社員番号` を入れます。結果は `%ColumnAsList%` に入ります。
   {% include shot.html file="features/variables/12-retrieve-data-table-column-into-list.webp" alt="「データ テーブル列をリストに取得」の設定画面" w="618" h="418" %}
2. **リストから重複する項目を削除**：`%ColumnAsList%` を指定します。番号の一覧が、重複なしになります。
   {% include shot.html file="features/variables/09-remove-duplicate-items-from-list.webp" alt="「リストから重複する項目を削除」の設定画面" w="658" h="320" %}
3. **変数の設定**：変数 `OutRow` に `2` を入れます。書き出し先の最初の行です。
4. **For each**：`%ColumnAsList%` を1つずつ処理します。
   1. **フィルター データ テーブル**：`社員番号` が `%CurrentItem%` と等しい行に絞り込みます。
   2. **Excel ワークシートに書き込む**：書き出し先のシートの「列」`A`、「行」`%OutRow%` に、`%FilteredDataTable[0:1]%` を書き込みます。これが、その番号の最初の1行です。
   3. **変数を大きくする**：`%OutRow%` に `1` を足します。
5. **Excel を閉じる**：「ドキュメントを保存」で閉じます。

最初の行の中の1つの値だけが要るときは、`%FilteredDataTable[0]['氏名']%` と書きます。

## つまずきやすいところ

- **4のクリアを飛ばすと、減った分だけ古い行が下に残ります**。元のシートに書き戻すときは必ず入れます。別のシートに書き出せば、クリアは要らず、元の表も残せます。
- **1つの列に数値と文字が混ざっていると、エラーになります**。読み取るときに「セルの内容を取得する形式」を「プレーン テキスト」にそろえます。
- **前後に空白があるだけでも、別の行として扱われます**。消えない重複があるときは、まず空白を疑います。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})

## 関連するレシピ

- [2つの表を突き合わせる（VLOOKUP の代わり）]({{ '/recipes/excel-lookup/' | relative_url }})
- [フォルダーの中の Excel を1つのシートにまとめる]({{ '/recipes/excel-merge-files/' | relative_url }})
- [担当者ごとに合計を出す]({{ '/recipes/excel-sum-group/' | relative_url }})

## 関連するエラー

- [型が合わない、演算子を適用できない]({{ '/errors/type-mismatch/' | relative_url }})
- [列またはプロパティが見つかりません]({{ '/errors/column-not-found/' | relative_url }})
