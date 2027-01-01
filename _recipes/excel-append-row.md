---
layout: post
title: "Excel の最後の行の下に1行追記する"
date: 2026-12-25 16:01:00 +0900
group: excel
categories: [recipes]
summary: "最初の空の行の番号を調べて、そこに書き込みます。1行分をまとめて書く方法も紹介します。"
sources:
  - title: "Excelのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

どこまで入力されているかを先に調べ、その次の行に書き込みます。記録用の一覧に1件ずつ足していくときの基本の形です。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **Excel の起動**：「次のドキュメントを開く」で、追記するブックを開きます。
2. **Excel ワークシートから最初の空の列や行を取得**：変数 `%FirstFreeRow%` に、最初の空の行の番号が入ります。
   {% include shot.html file="features/excel/37-get-first-free-column-or-row.webp" alt="「Excel ワークシートから最初の空の列や行を取得」の設定画面" w="618" h="418" %}
3. **Excel ワークシートに書き込む**：「書き込む値」に1列目の値、「書き込みモード」は「指定したセル上」、「列」に `A`、「行」に `%FirstFreeRow%` を入れます。
   {% include shot.html file="features/excel/14-write-to-excel-worksheet.webp" alt="「Excel ワークシートに書き込む」の設定画面" w="618" h="468" %}
4. 残りの列も同じように、「列」を `B`、`C` と変えて書き込みます。
5. **Excel を閉じる**：「Excel を閉じる前」を「ドキュメントを保存」に変えます。
   {% include shot.html file="features/excel/04-close-excel.webp" alt="「Excel を閉じる」の設定画面" w="618" h="418" %}

## 1行分をまとめて書く

「書き込む値」に1行だけの表を渡すと、右の列へ続けて書き込めます。3と4が1つのアクションで済みます。

`%{['2026-12-25', Name, Amount]}%`

`Name` と `Amount` は変数です。`%` は全体の前後に1つずつ付けます。

## つまずきやすいところ

- **「Excel を閉じる」の既定は「ドキュメントを保存しない」です**。変え忘れると、追記した内容が消えます。
- **リストを渡すと、横ではなく下に書かれます**。横に並べたいときは、上のように表の形で渡します。
- **2が見るのは、行全体が空かどうかです**。表の横にメモや別の表があると、その下の行が返ることがあります。そのときは「Excel ワークシートから列における最初の空の行を取得」で、表の1列だけを調べます。途中に空のセルがない、必ず値が入る列を指定します。
- 「Excel ワークシートのセルを追加」は、コピーしたセルを最後の行の下に貼るアクションです。変数の値を書く欄はありません。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})

## 関連するレシピ

- [処理の結果を Excel の同じ行に書き戻す]({{ '/recipes/excel-write-status/' | relative_url }})
- [フォルダーの中の Excel を1つのシートにまとめる]({{ '/recipes/excel-merge-files/' | relative_url }})
- [いつ何をしたかをテキスト ファイルに残す]({{ '/recipes/flow-log-file/' | relative_url }})

## 関連するエラー

- [Excel の読み書きに失敗する]({{ '/errors/excel-busy/' | relative_url }})
- [Excel を保存できない、読み取り専用と言われる]({{ '/errors/excel-file-in-use/' | relative_url }})
