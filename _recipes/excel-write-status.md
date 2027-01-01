---
layout: post
title: "処理の結果を Excel の同じ行に書き戻す"
date: 2026-12-25 16:06:00 +0900
group: excel
categories: [recipes]
summary: "行番号を自分で数えながらループを回し、「済」やエラーの内容を元の行に書き込みます。"
sources:
  - title: "Excelのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "変数のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "条件のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

どこまで終わったかを表に残しておくと、途中で止まっても続きから始められます。ループの中では今の行番号が分からないので、変数で数えます。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **Excel の起動** と **Excel ワークシートから読み取る** で、見出しありで表を読み取ります。ブックは開いたままにします。
2. **変数の設定**：変数 `RowNumber` に `1` を入れます。1 は見出しの行の番号です。
3. **For each**：「反復処理を行う値」に `%ExcelData%` を入れます。
   1. **変数を大きくする**：「変数名」に `%RowNumber%`、「大きくする数値」に `1` を入れます。ここで、今の行の番号になります。
      {% include shot.html file="features/variables/17-increase-variable.webp" alt="「変数を大きくする」の設定画面" w="658" h="318" %}
   2. **If**：`%CurrentItem['状態']%` が「と等しい (=)」`済` のとき、**次のループ** に進みます。
      {% include shot.html file="features/conditionals/05-if.webp" alt="「If」の設定画面" w="658" h="388" %}
   3. その行の処理をします。
   4. **Excel ワークシートに書き込む**：「列」`F`、「行」`%RowNumber%` に `済` を書き込みます。`F` は「状態」の列に合わせます。
      {% include shot.html file="features/excel/14-write-to-excel-worksheet.webp" alt="「Excel ワークシートに書き込む」の設定画面" w="618" h="468" %}
   5. **Excel の保存**：「ドキュメントを保存」のまま使います。
      {% include shot.html file="features/excel/03-save-excel.webp" alt="「Excel の保存」の設定画面" w="618" h="418" %}
4. **Excel を閉じる**：「ドキュメントを保存」で閉じます。

## 設定のポイント

- **足し算はループのいちばん上に置きます**。最後に置くと、「次のループ」で飛ばした行の分が数えられず、書き込む行がずれます。
- 1行ごとに保存しておけば、途中で止まっても、終わった行の印が残ります。件数が多くて時間がかかるときは、保存の回数を減らします。
- 見出しが3行目にある表なら、`RowNumber` の最初の値を `3` にします。読み取る範囲も「セル範囲の値」で3行目からにします。

## つまずきやすいところ

- **読み取ったあとで行を並べ替えたり消したりすると、番号がずれます**。書き戻すまで、シートの行は動かしません。
- **`%ExcelData%` を絞り込んでからループすると、行番号が合いません**。絞り込まずに、3-2 のように If で飛ばします。
- 書き込むだけでは、変数 `%ExcelData%` の中身は変わりません。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})

## 関連するレシピ

- [Excel を1行ずつ処理する]({{ '/recipes/excel-loop-rows/' | relative_url }})
- [1件失敗しても、残りの処理を続ける]({{ '/recipes/flow-skip-error/' | relative_url }})
- [Excel の最後の行の下に1行追記する]({{ '/recipes/excel-append-row/' | relative_url }})

## 関連するエラー

- [Excel の読み書きに失敗する]({{ '/errors/excel-busy/' | relative_url }})
- [Excel を保存できない、読み取り専用と言われる]({{ '/errors/excel-file-in-use/' | relative_url }})
