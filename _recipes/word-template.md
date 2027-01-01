---
layout: post
title: "Word のひな形に名前や金額を差し込む"
date: 2026-12-25 16:38:00 +0900
group: doc
categories: [recipes]
summary: "ひな形の【氏名】などの目印を、Excel の値に置き換えます。Word と PDF の両方で保存できます。"
sources:
  - title: "Excelのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Wordのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/word"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

案内状や契約書のように、一部だけが変わる文書を、一覧の人数分だけ作ります。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 準備

Word のひな形に、差し込む場所の目印を入れます。`【会社名】`、`【氏名】`、`【金額】` のように、本文に出てこない書き方にします。

## 作り方

1. **Excel の起動** と **Excel ワークシートから読み取る** で、見出しありで一覧を読み取ります。
2. **For each**：`%ExcelData%` を1行ずつ処理します。
   1. **Word を起動する**：「Word を起動する」を「次のドキュメントを開く」に変え、ひな形を開きます。
      {% include shot.html file="features/word/01-launch-word.webp" alt="「Word を起動する」の設定画面" w="582" h="393" %}
   2. **Word 文書内の単語を検索して置換する**：「検索するテキスト」に `【氏名】`、「置換するテキスト」に `%CurrentItem['氏名']%` を入れます。「すべての一致」をオンにします。目印の数だけ置きます。
      {% include shot.html file="features/word/08-find-and-replace-words-in-word-document.webp" alt="「Word 文書内の単語を検索して置換する」の設定画面" w="582" h="535" %}
   3. **Word を保存**：「保存モード」を「名前を付けてドキュメントを保存」に変え、「ドキュメント パス」に `C:\案内\%CurrentItem['氏名']%.docx` を入れます。
      {% include shot.html file="features/word/03-save-word.webp" alt="「Word を保存」の設定画面" w="582" h="393" %}
   4. **Word を閉じる**：保存は済んでいるので、「ドキュメントを保存しない」のまま使います。

## PDF で保存する

2-3 の「ドキュメント パス」の終わりを `.pdf` にすると、PDF で保存されます。「ドキュメント形式」が既定のときは、拡張子を見て形式が決まります。両方要るときは、「Word を保存」を2つ並べます。

## 設定のポイント

- 金額や日付は、先に文字の形をそろえてから差し込みます。
- 画像を入れたいときは、「Word 文書に画像を挿入する」で、目印の文字の前か後ろを指定できます。

## つまずきやすいところ

- **「すべての一致」の最初の値はオフです**。同じ目印が2か所あると、1つ目しか変わりません。
- **ひな形を上書きしないようにします**。「Word を保存」の「保存モード」が「ドキュメントを保存」のままだと、ひな形そのものが変わります。念のため、ひな形のコピーを別の場所に取っておきます。
- **「読み取り専用として開く」をオンにすると、置き換えができません**。
- **ヘッダー、フッター、テキスト ボックスの中の目印が変わるかどうかは、公式の説明にありません**。使うときは、1通作って確かめます。
- 氏名に `/` などファイル名に使えない文字があると、保存に失敗します。社員番号などをファイル名にすると安全です。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})
- [PADのアクション一覧　Word・Access・データベース]({{ '/features/pad-actions-word-access-database/' | relative_url }})

## 関連するレシピ

- [Excel を1行ずつ処理する]({{ '/recipes/excel-loop-rows/' | relative_url }})
- [Excel を PDF にする]({{ '/recipes/excel-to-pdf/' | relative_url }})
- [Excel の宛先一覧に1通ずつメールを送る]({{ '/recipes/mail-send-list/' | relative_url }})
