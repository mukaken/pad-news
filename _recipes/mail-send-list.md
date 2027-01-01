---
layout: post
title: "Excel の宛先一覧に1通ずつメールを送る"
date: 2026-12-25 16:32:00 +0900
group: mail
categories: [recipes]
summary: "宛名や金額を差し込み、人ごとに違う添付ファイルを付けて送ります。最初は下書きに保存して確かめます。"
sources:
  - title: "Excelのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Outlookのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "ファイルのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

一斉送信ではなく、1人に1通ずつ、名前を入れて送ります。まちがえて送ると取り消せないので、下書きで確かめる手順を先に作ります。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 準備

Excel に `会社名`、`氏名`、`メール`、`添付` の見出しを作ります。`添付` には、ファイルのフル パスを入れます。

## 作り方

1. **Excel の起動** と **Excel ワークシートから読み取る** で、見出しありで一覧を読み取ります。
2. **Outlook を起動します** を置きます。
3. **For each**：`%ExcelData%` を1行ずつ処理します。
   1. **ファイルが存在する場合**：「ファイルが次の場合」を「存在しない」に変え、`%CurrentItem['添付']%` を調べます。ないときは記録して、**次のループ** に進みます。
      {% include shot.html file="features/file/01-if-file-exists.webp" alt="「ファイルが存在する場合」の設定画面" w="658" h="318" %}
   2. **Outlook からのメール メッセージの送信**：
      {% include shot.html file="features/outlook/03-send-email-message-through-outlook.webp" alt="「Outlook からのメール メッセージの送信」の設定画面" w="582" h="785" %}
      - 「アカウント」に自分のアドレス、「宛先」に `%CurrentItem['メール']%` を入れます。
      - 「件名」と「本文」に文章を書き、名前のところに `%CurrentItem['氏名']%` を入れます。
      - 「添付ファイル」に `%CurrentItem['添付']%` を入れます。
      - 「下書きとして保存」をオンにします。
4. **Outlook を閉じます** と **Excel を閉じる** を置きます。Excel に `済` を書いたときは「ドキュメントを保存」にします。

Outlook の下書きを開き、宛先、名前、添付の組み合わせを確かめます。問題がなければ「下書きとして保存」をオフにして、送ります。下書きで確かめる間は、Excel に `済` を書いて保存しないでください。`済` が残ると、本番で全員が飛ばされます。

## 設定のポイント

- 宛先を2人以上にするときは、セミコロンで区切ります。
- 添付ファイルを2つ以上付けるときは、それぞれを `"` で囲み、間に空白を1つ入れます。
- 共有のアドレスから送るときは、「メール メッセージの送信元」を「その他のメールボックス」に変え、「送信元」に共有のアドレスを入れます。

## つまずきやすいところ

- **送信のアクションに、自動の再試行を付けません**。エラーが出ても送信は済んでいることがあり、同じメールが2通届くおそれがあります。
- **途中で止まったあとに最初から動かすと、送り済みの人にもう一度届きます**。1通ごとに Excel へ `済` を書き、すぐあとに **Excel の保存** を置きます。次に動かすときは、`済` の行を飛ばします。保存しないと、途中で止まったときに `済` が残らず、同じ人に2通届きます。
- **件数が多いときは、会社や契約の送信数の上限を確かめます**。
- 新しい Outlook には対応していません。
- 宣伝のメールには、相手の同意や配信停止の案内などの決まりがあります。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
- [PADのアクション一覧　メール]({{ '/features/pad-actions-mail/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})
- [PADのアクション一覧　ファイルとフォルダー]({{ '/features/pad-actions-file-folder/' | relative_url }})

## 関連するレシピ

- [Excel を1行ずつ処理する]({{ '/recipes/excel-loop-rows/' | relative_url }})
- [Excel の表をメールの本文に入れて送る]({{ '/recipes/mail-html-table/' | relative_url }})
- [処理の結果を Excel の同じ行に書き戻す]({{ '/recipes/excel-write-status/' | relative_url }})

## 関連するエラー

- [Outlook を起動できませんでした]({{ '/errors/outlook-launch-failed/' | relative_url }})
- [Outlook のアカウントやメール フォルダーが見つからない]({{ '/errors/outlook-folder-not-found/' | relative_url }})
