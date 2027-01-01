---
layout: post
title: "同じ処理を別のフローに分けて、値を渡して呼び出す"
date: 2026-12-25 16:49:00 +0900
group: flow
categories: [recipes]
summary: "サインインや記録など、何度も使う部分を子フローにします。入力変数で渡し、出力変数で受け取ります。"
sources:
  - title: "変数のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "フロー コントロールのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "条件のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "フローを実行するのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/runflow"
  - title: "フローから別のフローを動かす（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/run-desktop-flow-action"
  - title: "変数の管理（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/manage-variables"
---

同じ手順をいくつものフローに貼り付けると、直すときに全部を直すことになります。別のフローに分けておけば、直すのは1か所です。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 子フローを作る

1. 新しいフローを作ります。名前は `共通_サインイン` のように、何をするかが分かるものにします。
2. 変数の一覧の「入出力変数」で、受け取る値を「入力」、返す値を「出力」として作ります。
   - 入力の例：`SystemName`（どのシステムか）
   - 出力の例：`IsSuccess`（うまくいったか）、`ErrorText`（だめだった理由）
3. **変数の設定** で、`IsSuccess` に `%False%` を入れます。
4. **ブロック エラー発生時** で、処理の全体を囲みます。「フロー実行を続行する」を選び、「ブロックの末尾に移動する」にします。「フロー終了エラーを処理する」もオンにします。ブロックの中の最後で、`IsSuccess` を `%True%` に変えます。
   {% include shot.html file="features/flow-control/08-on-block-error.webp" alt="「ブロック エラー発生時」の設定画面" w="668" h="539" %}
5. ブロックの End の下に **If** を置きます。`%IsSuccess%` が `%False%` のとき、**最後のエラーを取得** を実行し、`ErrorText` に `%LastError.Message%` を入れます。
6. 保存します。

## 親フローから呼び出す

1. **Desktop フローを実行**：「Desktop フロー」で子フローを選びます。入力変数の欄が出るので、値を入れます。
   {% include shot.html file="features/run-flow/01-run-desktop-flow.webp" alt="「Desktop フローを実行」の設定画面" w="618" h="418" %}
2. 「フローが完了するまで待機する」はオンのままにします。
3. **If**：`%IsSuccess%` を見て、だめだったときの処理を分けます。

## サブフローとの使い分け

| | サブフロー | 子フロー |
|---|---|---|
| 使える範囲 | 同じフローの中だけ | ほかのフローからも |
| 値の渡し方 | 同じ変数をそのまま使う（ローカルを選んだときを除く） | 入力変数と出力変数 |
| 向いているもの | 長いフローの整理 | 何本ものフローで使う処理 |

## つまずきやすいところ

- **「フローが完了するまで待機する」をオフにすると、出力変数は受け取れません**。子フローは、親フローと同時に動きます。
- **子フローの入力や出力の名前を変えると、呼び出す側も見直しが必要です**。先に名前を決めておきます。
- **お互いを呼び合うことはできません**。A が B を呼び、B が A を呼ぶ形は作れません。
- **子フローの中のエラーを受け止めないと、親フローの「Desktop フローを実行」がエラーになります**。`IsSuccess` を調べるところまで進みません。
- **子フローで開いたブラウザーや Excel を親フローで続けて使うなら、インスタンスを出力変数で返します**。出力変数の「データの種類」でインスタンスを選び、子フローの最後に入れます。親フローでは一覧に出ないことがあるので、`%Browser%` のように変数名を手で入れます。親フローで使わないものは、子フローの中で閉じます。
- 共有するときは、親フローだけでなく子フローも使えるようにしておきます。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})

## 関連するレシピ

- [フォルダーや宛先をフローの外のファイルに書いておく]({{ '/recipes/flow-settings-file/' | relative_url }})
- [ときどき出る確認画面を閉じる]({{ '/recipes/app-popup-close/' | relative_url }})
- [いつ何をしたかをテキスト ファイルに残す]({{ '/recipes/flow-log-file/' | relative_url }})

## 関連するエラー

- [「Desktop フローを実行」で呼び出したフローのエラー]({{ '/errors/child-flow-failed/' | relative_url }})
- [止まらないフローにする（エラー処理の基本）]({{ '/errors/error-handling/' | relative_url }})
