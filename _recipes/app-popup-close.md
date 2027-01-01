---
layout: post
title: "ときどき出る確認画面を閉じる"
date: 2026-12-25 16:41:00 +0900
group: app
categories: [recipes]
summary: "「更新しますか」のような、出たり出なかったりする画面に備えます。決まった場所で出るなら If、いつ出るか分からないなら別のフローで見張ります。"
sources:
  - title: "フロー コントロールのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "UI オートメーションのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/uiautomation"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "フローを実行するのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/runflow"
  - title: "フローから別のフローを動かす（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/run-desktop-flow-action"
---

毎回出る画面なら、普通に操作すれば済みます。困るのは、日によって出たり出なかったりする画面です。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 出る場所が決まっているとき

1. 画面が出るかもしれない操作のあとに、**待機** を2秒ほど置きます。
2. **ウィンドウが次の条件を満たす場合**：
   {% include shot.html file="features/ui-automation/14-if-window.webp" alt="「ウィンドウが次の条件を満たす場合」の設定画面" w="620" h="346" %}
   - 「ウィンドウの取得」を「タイトルやクラスごと」に変え、「ウィンドウ タイトル」に `更新の確認*` などを入れます。
   - 「ウィンドウが次の条件を満たすかどうかを確認する」は「開いている」のままです。
3. その中に **ウィンドウ内のボタンを押す** を置き、「後で」や「OK」を押します。閉じるだけでよければ、**ウィンドウを閉じる** を使います。

## いつ出るか分からないとき

見張るだけのフローを別に作り、同時に動かします。

1. 新しいフローを作り、**ループ条件** で終わらないループを作ります。「最初のオペランド」と「2 番目のオペランド」の両方に `1` を入れます。
   {% include shot.html file="features/loops/04-loop-condition.webp" alt="「ループ条件」の設定画面" w="658" h="340" %}
2. 中に、上の2と3、そして **待機**（3秒）を入れます。
3. 元のフローの最初に **Desktop フローを実行** を置き、見張りのフローを選びます。「フローが完了するまで待機する」をオフにします。
   {% include shot.html file="features/run-flow/01-run-desktop-flow.webp" alt="「Desktop フローを実行」の設定画面" w="618" h="418" %}

元のフローが終わると、見張りのフローも自動で止まります。

## 設定のポイント

- Web ページの中のポップアップなら、ブラウザーのアクションの「詳細」にある「ポップアップ ダイアログが表示された場合」で、閉じるかボタンを押すかを決められます。
- 同時に動かせるフローは、元のフローのほかに6つまでです。子フローから動かしたものも数えます。

## つまずきやすいところ

- **画面の内容を見ずに閉じないようにします**。エラーの画面まで閉じてしまうと、失敗に気づけません。タイトルだけでなく、「ウィンドウが次を含む場合」で中の文字も確かめます。
- **閉じる前に、画面を画像で残しておくと役に立ちます**。「スクリーンショットを取得」で保存します。
- **見張りのフローと元のフローが、同時に画面を操作することがあります**。文字を入力している途中に割り込まれると、入力が欠けます。見張るのは、本当に必要な画面だけにします。
- **見張りのフローがエラーで止まると、その後の画面は閉じられません**。中のボタンを押すアクションには、「エラー発生時」で「フロー実行を続行する」を付けておきます。
- 見張りのフローで終わらないループを使うと、フロー チェッカーが警告を出すことがあります。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})
- [PADのアクション一覧　UI オートメーション]({{ '/features/pad-actions-ui-automation/' | relative_url }})

## 関連するレシピ

- [アプリを起動して、画面が出てから操作する]({{ '/recipes/app-launch-wait/' | relative_url }})
- [同じ処理を別のフローに分けて、値を渡して呼び出す]({{ '/recipes/flow-child/' | relative_url }})
- [1件失敗しても、残りの処理を続ける]({{ '/recipes/flow-skip-error/' | relative_url }})

## 関連するエラー

- [ウィンドウを取得できません]({{ '/errors/window-not-found/' | relative_url }})
- [「Desktop フローを実行」で呼び出したフローのエラー]({{ '/errors/child-flow-failed/' | relative_url }})
