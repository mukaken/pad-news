---
layout: post
title: "いちばん新しいファイルを1つだけ使う"
date: 2026-12-25 16:16:00 +0900
group: file
categories: [recipes]
summary: "更新日時の新しい順に並べて取得し、先頭の1つを使います。ファイルがないときの分岐も入れます。"
sources:
  - title: "フォルダーのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/folder"
  - title: "条件のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "フロー コントロールのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "日時のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/datetime"
  - title: "データ型のプロパティ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

毎日違う名前で出力されるファイルのうち、最新のものだけを処理したいときの方法です。名前を調べる必要はありません。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **フォルダー内のファイルを取得**：「フォルダー」と、`売上*.csv` のような「ファイル フィルター」を指定します。
   {% include shot.html file="features/folder/03-get-files-in-folder.webp" alt="「フォルダー内のファイルを取得」の設定画面" w="582" h="417" %}
   - 「詳細」を開き、「並べ替え基準」を「最終変更日時」にします。
   - そのすぐ下の「降順」をオンにします。
2. **If**：「最初のオペランド」に `%Files.Count%`、「演算子」に「と等しい (=)」、「2 番目のオペランド」に `0` を入れます。中に **フローを停止する** か、知らせるアクションを置きます。
   {% include shot.html file="features/conditionals/05-if.webp" alt="「If」の設定画面" w="658" h="388" %}
3. このあとのアクションでは、`%Files[0]%` を使います。これが、いちばん新しいファイルです。場所の文字が要るときは `%Files[0].FullName%` です。

## 設定のポイント

- 最新の3つが欲しいときは `%Files[0:3]%` と書きます。
- 今日のファイルかどうかも調べたいときは、**現在の日時を取得** の「取得」を「現在の日付のみ」にします。結果は今日の 0:00 です。続けて **If** を置き、`%Files[0].LastModified%` が「より小さい (<)」`%CurrentDateTime%` なら、今日のファイルではないので止めます。

## つまずきやすいところ

- **「降順」をオンにしないと、いちばん古いファイルになります**。同じ名前の「降順」が3つ並んでいるので、「並べ替え基準」のすぐ下のものを選びます。
- **ファイルが1つもないときに `%Files[0]%` を使うと、エラーで止まります**。2の分岐を必ず入れます。
- **`~$` で始まる Excel の作業用ファイルが先頭に来ることがあります**。フィルターを `売上*.xlsx` のように、名前の始まりまで指定すると避けられます。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　ファイルとフォルダー]({{ '/features/pad-actions-file-folder/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})
- [PADのアクション一覧　テキストと日時]({{ '/features/pad-actions-text-datetime/' | relative_url }})

## 関連するレシピ

- [ファイルができるまで待つ]({{ '/recipes/file-wait/' | relative_url }})
- [Web からファイルをダウンロードして決まった場所に保存する]({{ '/recipes/web-download-file/' | relative_url }})
- [CSV を文字化けさせずに Excel に入れる]({{ '/recipes/csv-to-excel/' | relative_url }})

## 関連するエラー

- [インデックスは範囲外です]({{ '/errors/index-out-of-range/' | relative_url }})
