---
layout: post
title: "Outlook の添付ファイルをまとめて保存する"
date: 2026-12-25 16:31:00 +0900
group: mail
categories: [recipes]
summary: "件名や差出人で絞り込み、受け取りと同時に添付ファイルをフォルダーに保存します。"
sources:
  - title: "Outlookのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "ファイルのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "データ型のプロパティ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

取引先から届く請求書の PDF を、メールを開かずに集めます。取得と保存は、1つのアクションでできます。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **Outlook を起動します**：`%OutlookInstance%` ができます。
2. **Outlook からメール メッセージを取得**：
   {% include shot.html file="features/outlook/02-retrieve-email-messages-from-outlook.webp" alt="「Outlook からメール メッセージを取得」の設定画面" w="582" h="758" %}
   - 「アカウント」に Outlook のアカウント名（ふつうは自分のメールアドレス）、「メール フォルダー」に Outlook に出ているフォルダーの名前を入れます。
   - 「取得」を「未読のメール メッセージのみ」に変えます。
   - 「件名に次が含まれています」に `請求書` などを入れて絞り込みます。
   - 「添付ファイル」を「添付ファイルを保存します」に変え、「添付ファイルを次に保存します」にフォルダーを指定します。
3. **For each**：`%RetrievedEmails%` を1通ずつ見ます。
   - 保存されたファイルの一覧は `%CurrentItem.Attachments%`、差出人は `%CurrentItem.From%`、件名は `%CurrentItem.Subject%` です。
4. **Outlook を閉じます** を置きます。

## 設定のポイント

- 受信トレイの中のフォルダーは、`受信トレイ\請求書` のように `\` でつなげます。
- PDF だけを残したいときは、3の中でもう1つ For each を回し、`%CurrentItem.Attachments%` を1つずつ調べます。`%CurrentItem2.Extension.ToLower%` が `.pdf` でないものを削除します。`ToLower` は小文字にそろえる指定です。付けないと、`.PDF` のファイルまで消えるおそれがあります。
- 差出人ごとにフォルダーを分けたいときは、いったん1か所に保存し、3の中で **ファイルの移動** を使います。

## つまずきやすいところ

- **新しい Outlook には対応していません**。従来の Outlook デスクトップ アプリが必要です。
- **取得したメールは既読になります**。未読のまま残したいときは「既読としてマークします」をオフにします。
- **差出人で絞り込んでも0件になることがあります**。社内のアドレスが別の形で保存されていると一致しません。そのときは件名で絞り込み、差出人はループの中で調べます。
- **署名の画像も添付ファイルとして保存されることがあります**。拡張子で分けます。
- 同じ名前の添付ファイルが届いたときに上書きされるかどうかは、公式の説明にありません。動かすたびに新しいフォルダーを作って保存すると安全です。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　メール]({{ '/features/pad-actions-mail/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})
- [PADのアクション一覧　ファイルとフォルダー]({{ '/features/pad-actions-file-folder/' | relative_url }})

## 関連するレシピ

- [未読メールだけを処理して、終わったらフォルダーに移す]({{ '/recipes/mail-unread-move/' | relative_url }})
- [ファイル名を見てフォルダーに振り分ける]({{ '/recipes/file-sort-folder/' | relative_url }})
- [PDF の請求書から番号と金額を取り出す]({{ '/recipes/pdf-extract-fields/' | relative_url }})

## 関連するエラー

- [メールがあるのに 0 件になる]({{ '/errors/outlook-no-mail/' | relative_url }})
- [Outlook のアカウントやメール フォルダーが見つからない]({{ '/errors/outlook-folder-not-found/' | relative_url }})
- [Outlook を起動できませんでした]({{ '/errors/outlook-launch-failed/' | relative_url }})
