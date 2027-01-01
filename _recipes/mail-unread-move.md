---
layout: post
title: "未読メールだけを処理して、終わったらフォルダーに移す"
date: 2026-12-25 16:33:00 +0900
group: mail
categories: [recipes]
summary: "未読で絞り込んで処理し、終わったメールを「処理済み」に移します。失敗したメールは受信トレイに残るので、あとで見つけられます。"
sources:
  - title: "Outlookのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "フロー コントロールのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "データ型のプロパティ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

「未読かどうか」だけを目印にすると、途中で失敗したメールまで既読になり、次から拾えません。処理が終わったものを別のフォルダーに移すと、残っているものがそのまま未処理の一覧になります。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. Outlook の受信トレイの中に、`処理済み` というフォルダーを作っておきます。
2. **Outlook を起動します** を置きます。
3. **Outlook からメール メッセージを取得**：「取得」を「未読のメール メッセージのみ」にし、件名などで絞り込みます。「既読としてマークします」はオフにします。
   {% include shot.html file="features/outlook/02-retrieve-email-messages-from-outlook.webp" alt="「Outlook からメール メッセージを取得」の設定画面" w="582" h="758" %}
4. **For each**：`%RetrievedEmails%` を1通ずつ処理します。
   1. **ブロック エラー発生時** で、4-2 と 4-3 を囲みます。「フロー実行を続行する」を選び、「ブロックの末尾に移動する」にします。「フロー終了エラーを処理する」もオンにします。「次のアクションに移動」だと、失敗したメールも 4-3 で移ってしまいます。
      {% include shot.html file="features/flow-control/08-on-block-error.webp" alt="「ブロック エラー発生時」の設定画面" w="668" h="539" %}
   2. 本文 `%CurrentItem.Body%` などを使って、必要な処理をします。
   3. **Outlook でメール メッセージを処理**：「処理するメール メッセージ」に `%CurrentItem%` を入れます。「操作」は「メール メッセージをメール フォルダーへ移動します」のまま、「メール フォルダー」に `受信トレイ\処理済み` を入れます。
      {% include shot.html file="features/outlook/04-process-email-messages-in-outlook.webp" alt="「Outlook でメール メッセージを処理」の設定画面" w="582" h="440" %}
5. **Outlook を閉じます** を置きます。

## 設定のポイント

- **人が先に開いて既読になったメールは、拾われません**。人も見る受信トレイなら、3の「取得」を「すべてのメール メッセージ」のままにします。終わったメールは別のフォルダーに移るので、二重には処理されません。
- 本文から番号や金額を取り出すときは、「テキストの解析」を使います。
- 本文が HTML で崩れて見えるときは、`%CurrentItem.BodyText%` を使います。文字だけの本文が入ります。

## つまずきやすいところ

- **「既読としてマークします」は、最初からオンです**。そのままだと、取得しただけで全部が既読になります。
- **4-3 は、4-2 が終わったあとに置きます**。先に移すと、失敗したメールが処理済みに入ってしまいます。
- **移したあとのメールは、もう一度操作できないことがあります**。返信や保存は、移す前に済ませます。
- フォルダーの名前は、Outlook に出ているとおりに書きます。表示が英語なら `Inbox` です。
- 新しい Outlook には対応していません。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　メール]({{ '/features/pad-actions-mail/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})

## 関連するレシピ

- [Outlook の添付ファイルをまとめて保存する]({{ '/recipes/mail-save-attachments/' | relative_url }})
- [1件失敗しても、残りの処理を続ける]({{ '/recipes/flow-skip-error/' | relative_url }})
- [文章の中から電話番号や請求番号を抜き出す]({{ '/recipes/text-regex-extract/' | relative_url }})

## 関連するエラー

- [メールがあるのに 0 件になる]({{ '/errors/outlook-no-mail/' | relative_url }})
- [Outlook のアカウントやメール フォルダーが見つからない]({{ '/errors/outlook-folder-not-found/' | relative_url }})
- [Outlook を起動できませんでした]({{ '/errors/outlook-launch-failed/' | relative_url }})
