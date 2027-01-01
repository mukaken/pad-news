---
layout: post
title: "Excel の表をメールの本文に入れて送る"
date: 2026-12-25 16:34:00 +0900
group: mail
categories: [recipes]
summary: "表を HTML に組み立てて、本文に貼り付けます。添付を開かなくても、相手がすぐに中身を見られます。"
sources:
  - title: "Excelのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "変数のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Outlookのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

毎朝の集計や未処理の一覧を、本文の中の表として送ります。1行ずつ HTML の文字を足していく作り方です。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **Excel の起動** でブックを開き、**Excel ワークシートから読み取る** で見出しありで表を読み取ります。「セルの内容を取得する形式」は「プレーン テキスト」にし、読み終わったら **Excel を閉じる** を置きます。
2. **変数の設定**：変数 `Rows` に `%""%` を入れます。
3. **For each**：`%ExcelData%` を1行ずつ処理し、中に **変数の設定** を置きます。変数 `Rows` に、次の値を入れます。

   ```html
   %Rows%<tr><td>%CurrentItem['取引先']%</td><td align="right">%CurrentItem['金額']%</td></tr>
   ```

4. **Outlook を起動します** と **Outlook からのメール メッセージの送信** を置きます。「本文」に次を入れ、「本文 は HTML です」をオンにします。
   {% include shot.html file="features/outlook/03-send-email-message-through-outlook.webp" alt="「Outlook からのメール メッセージの送信」の設定画面" w="582" h="785" %}

   ```html
   <p>おつかれさまです。本日の一覧です。</p>
   <table border="1" cellspacing="0" cellpadding="6">
   <tr><th>取引先</th><th>金額</th></tr>
   %Rows%
   </table>
   ```

5. 最初は「下書きとして保存」をオンにして、見た目を確かめます。

## 設定のポイント

- 色や幅は `<td style="background-color:#fff2cc">` のように、それぞれのタグの中に書きます。メールのアプリは、まとめて書いたスタイルを無視することがあります。
- 決まった文面を画面で作りたいときは、「HTML コンテンツを作成」が使えます。できた `%HtmlContent%` を本文に入れます。
- 0件のときは表を送らず、「本日はありません」と書いて送ると、動いたことも伝わります。

## つまずきやすいところ

- **「本文 は HTML です」がオフだと、タグがそのまま文字で届きます**。
- **データに `<` や `&` が入っていると、表が崩れます**。3のループの中で、「変数の設定」の前に「テキストを置換する」を2つ置きます。1つ目は `%CurrentItem['取引先']%` の `&` を `&amp;` に、2つ目はその結果の `<` を `&lt;` に変えます。どちらも結果の変数名を `SafeName` にし、HTML の行には `%SafeName%` を入れます。順番を逆にすると、うまくいきません。
- **`Rows` を空にするのは、ループの前です**。ループの中に置くと、最後の1行しか残りません。
- 幅を `width="50%"` のように書くときは、`%` を `%%` と重ねます。
- 新しい Outlook には対応していません。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})
- [PADのアクション一覧　メール]({{ '/features/pad-actions-mail/' | relative_url }})

## 関連するレシピ

- [Excel の宛先一覧に1通ずつメールを送る]({{ '/recipes/mail-send-list/' | relative_url }})
- [条件に合う行だけを取り出して別のシートに書く]({{ '/recipes/excel-filter-rows/' | relative_url }})
- [エラーのときに画面の画像を付けてメールで知らせる]({{ '/recipes/flow-notify-error/' | relative_url }})

## 関連するエラー

- [Outlook を起動できませんでした]({{ '/errors/outlook-launch-failed/' | relative_url }})
- [構文エラーです]({{ '/errors/syntax-error/' | relative_url }})
