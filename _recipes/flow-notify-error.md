---
layout: post
title: "エラーのときに画面の画像を付けてメールで知らせる"
date: 2026-12-25 16:45:00 +0900
group: flow
categories: [recipes]
summary: "フロー全体をエラー処理で囲み、失敗したら画像、エラーの内容、場所をまとめて送ります。"
sources:
  - title: "フロー コントロールのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "日時のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/datetime"
  - title: "テキストのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "ワークステーションのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/workstation"
  - title: "Outlookのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/outlook"
  - title: "ファイルのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "エラーの処理（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors"
  - title: "データ型のプロパティ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

朝来たら止まっていた、でも理由が分からない、というのを防ぎます。止まった瞬間の画面があると、原因を探す時間が短くなります。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 知らせるサブフローを作る

新しいサブフロー `NotifyError` を作り、次の順に置きます。

1. **最後のエラーを取得**：結果は `%LastError%` に入ります。
   {% include shot.html file="features/flow-control/12-get-last-error.webp" alt="「最後のエラーを取得」の設定画面" w="658" h="314" %}
2. **現在の日時を取得** と **日時の値をテキスト値に変換** で、`yyyyMMdd_HHmmss` の文字を作ります。「使用する形式」を「カスタム」に変え、「カスタム形式」にこの形を入れます。
3. **スクリーンショットを取得**：
   {% include shot.html file="features/workstation/08-take-screenshot.webp" alt="「スクリーンショットを取得」の設定画面" w="618" h="418" %}
   - 「キャプチャ」は「すべての画面」のままにします。
   - 「スクリーンショットの保存先」を「ファイル」に変え、「画像ファイル」に `C:\ログ\error_%FormattedDateTime%.png` を入れます。
   - 「画像の形式」を「PNG」に変えます。
4. **Outlook を起動します** と **Outlook からのメール メッセージの送信**：自分あてに送ります。「添付ファイル」に3の画像を付け、「本文」に次を入れます。画像がないときの送り方は、下の「つまずきやすいところ」にあります。

   ```
   場所：%LastError.SubflowName% の %LastError.ActionIndex% 行目
   アクション：%LastError.ActionName%
   内容：%LastError.Message%
   ```

5. **フローを停止する**：「フローの終了」をエラーのほうに変え、「エラー メッセージ」に `%LastError.Message%` を入れます。
   {% include shot.html file="features/flow-control/07-stop-flow.webp" alt="「フローを停止する」の設定画面" w="658" h="314" %}

## メインのフローを囲む

1. メインのいちばん上に **ブロック エラー発生時** を置き、全部のアクションを中に入れます。
   {% include shot.html file="features/flow-control/08-on-block-error.webp" alt="「ブロック エラー発生時」の設定画面" w="668" h="539" %}
2. 「新しいルール」で「サブフローの実行」を選び、`NotifyError` を指定します。
3. 「フロー終了エラーを処理する」をオンにします。

## つまずきやすいところ

- **最後に「フローを停止する」でエラーとして終わらせます**。これがないと、実行の履歴では成功に見えることがあります。
- **知らせるサブフローの中でも、エラーは起きます**。画像の保存とメールの送信には、「エラー発生時」で「フロー実行を続行する」を付けます。ただし、画像がないまま添付しようとすると、メールの送信も失敗します。**ファイルが存在する場合** で画像があるかを調べ、あるときは添付して、ないとき（Else）は添付なしで送ります。
- **画像には、個人情報や社外秘の画面が写ることがあります**。送り先と保存先を限り、古い画像は定期的に消します。
- **画面がロックされていると、画像を撮れないことがあります**。上のように分けておけば、そのときもエラーの内容だけは届きます。
- 新しい Outlook には対応していません。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})
- [PADのアクション一覧　テキストと日時]({{ '/features/pad-actions-text-datetime/' | relative_url }})
- [PADのアクション一覧　システム]({{ '/features/pad-actions-system/' | relative_url }})
- [PADのアクション一覧　メール]({{ '/features/pad-actions-mail/' | relative_url }})
- [PADのアクション一覧　ファイルとフォルダー]({{ '/features/pad-actions-file-folder/' | relative_url }})

## 関連するレシピ

- [1件失敗しても、残りの処理を続ける]({{ '/recipes/flow-skip-error/' | relative_url }})
- [いつ何をしたかをテキスト ファイルに残す]({{ '/recipes/flow-log-file/' | relative_url }})
- [Excel の表をメールの本文に入れて送る]({{ '/recipes/mail-html-table/' | relative_url }})

## 関連するエラー

- [止まらないフローにする（エラー処理の基本）]({{ '/errors/error-handling/' | relative_url }})
- [スクリーンショットを取得できませんでした]({{ '/errors/screenshot-failed/' | relative_url }})
- [Outlook を起動できませんでした]({{ '/errors/outlook-launch-failed/' | relative_url }})
