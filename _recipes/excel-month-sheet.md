---
layout: post
title: "ひな形のシートをコピーして今月のシートを作る"
date: 2026-12-25 16:08:00 +0900
group: excel
categories: [recipes]
summary: "同じ名前のシートがないかを調べてから、ひな形をコピーして「2026年12月」のような名前を付けます。"
sources:
  - title: "日時のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/datetime"
  - title: "テキストのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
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

月報や勤務表のように、毎月同じ形のシートを増やす作業です。2回動かしても、同じ月のシートが重ならないようにします。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **現在の日時を取得**：既定のまま使います。
2. **日時の値をテキスト値に変換**：「変換する datetime」に `%CurrentDateTime%` を入れます。「使用する形式」を「カスタム」、「カスタム形式」を `yyyy年MM月` にします。結果は `%FormattedDateTime%` に入ります。
   {% include shot.html file="features/text/11-convert-datetime-to-text.webp" alt="「日時の値をテキスト値に変換」の設定画面" w="620" h="401" %}
3. **Excel の起動**：対象のブックを開きます。
4. **すべての Excel ワークシートの取得**：シート名の一覧が `%SheetNames%` に入ります。
   {% include shot.html file="features/excel/09-get-all-excel-worksheets.webp" alt="「すべての Excel ワークシートの取得」の設定画面" w="618" h="418" %}
5. **変数の設定**：変数 `Found` に `%False%` を入れます。
6. **For each**：`%SheetNames%` を1つずつ調べます。
   1. **If**：`%CurrentItem%` が「と等しい (=)」`%FormattedDateTime%` のとき、**変数の設定** で `Found` を `%True%` に変え、**ループを抜ける** を置きます。
7. **If**：`%Found%` が「と等しい (=)」`%False%` のとき、次の2つを実行します。
   1. **Excel ワークシートをコピー**：「ワークシート名」に `ひな形`、「コピー先 Excel インスタンス」に同じ `%ExcelInstance%`、「ワークシートの新しい名前」に `%FormattedDateTime%` を入れます。「次の場所にワークシートを貼り付ける:」は「最後のワークシート」にします。
      {% include shot.html file="features/excel/11-copy-excel-worksheet.webp" alt="「Excel ワークシートをコピー」の設定画面" w="618" h="518" %}
   2. **Excel ワークシートに書き込む**：先に **アクティブな Excel ワークシートの設定** で新しいシートに切り替え、`A1` などに月の名前を書き込みます。
8. **Excel を閉じる**：「ドキュメントを保存」で閉じます。

## 設定のポイント

- 来月分を先に作るときは、1の次に「加算する日時」を置き、「日時」に `%CurrentDateTime%`、「加算」に `1`、「時間単位」に「月」を指定します。結果は `%ResultedDate%` に入るので、2の「変換する datetime」もこの変数に変えます。
- 別のブックにコピーするときは、「コピー先 Excel インスタンス」に、別に開いたブックの変数を指定します。

## つまずきやすいところ

- **「次の場所にワークシートを貼り付ける:」の既定は「最初のワークシート」です**。変えないと、いちばん左に増えていきます。
- **「時間単位」の既定は「秒」です**。変え忘れると、1か月ではなく1秒しか進みません。
- **シート名には `/` や `:` を使えません**。`2026/12` ではなく、`2026年12月` や `2026-12` にします。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　テキストと日時]({{ '/features/pad-actions-text-datetime/' | relative_url }})
- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})

## 関連するレシピ

- [今月の月初と月末の日付を求める]({{ '/recipes/date-month-range/' | relative_url }})
- [Excel の最後の行の下に1行追記する]({{ '/recipes/excel-append-row/' | relative_url }})
- [1件失敗しても、残りの処理を続ける]({{ '/recipes/flow-skip-error/' | relative_url }})

## 関連するエラー

- [ワークシートが見つからない、追加や名前の変更ができない]({{ '/errors/excel-worksheet-error/' | relative_url }})
