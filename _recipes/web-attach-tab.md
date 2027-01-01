---
layout: post
title: "すでに開いているブラウザーのタブを操作する"
date: 2026-12-25 16:28:00 +0900
group: web
categories: [recipes]
summary: "新しく開かずに、今あるタブにつなぎます。人がサインインしたあとの画面や、別のタブで開いた画面に使えます。"
sources:
  - title: "ブラウザー自動化のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/webautomation"
  - title: "新しいタブで開くリンクを扱う（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/links-open-new-tabs"
  - title: "Web ページの自動化（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/automation-web"
---

2段階認証は人が行い、その先だけを自動化したいときや、リンクを押したら新しいタブが開くときに使います。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **新しい Microsoft Edge を起動**：「起動モード」を「実行中のインスタンスに接続する」に変えます。
   {% include shot.html file="features/browser-automation/06-launch-new-microsoft-edge.webp" alt="「新しい Microsoft Edge を起動」の設定画面" w="582" h="471" %}
2. 「Microsoft Edge タブに接続する」で、タブの探し方を選びます。

   | 選択肢 | 使う場面 |
   |---|---|
   | タイトルを使用 | タブに出ている名前が決まっている |
   | URL を使用 | アドレスが決まっている |
   | フォアグラウンド ウィンドウを使用 | いちばん手前のタブをそのまま使う |

3. 「Microsoft Edge タブの一致モード」を「部分一致」にすると、タイトルやアドレスの一部だけで探せます。探す文字は「タブのタイトル」か「タブの URL」に入れます。
4. 接続できたタブは `%Browser%` に入ります。あとのアクションで「Web ブラウザー インスタンス」に指定します。

## 新しいタブが開くとき

リンクを押したあとに、もう一度1を置き、新しいタブのタイトルかアドレスで接続します。変数名を `NewTab` に変えておくと、元のタブと使い分けられます。

## つまずきやすいところ

- **`%Browser%` は、最初につないだタブを指し続けます**。画面の見た目が新しいタブに変わっても、アクションは元のタブを操作します。
- **PAD を動かしている人と同じユーザーで開いたブラウザーにしか、つなげません**。管理者として開いたブラウザーなどでは失敗します。
- **一致するタブがいくつもあるときは、どれにつながるか分かりません**。関係のないタブを閉じておくか、もっと細かく指定します。
- 一致モードを「混在」にして「URL を使用」で探すと、時間切れまでの前半は完全に同じアドレスを探し、後半で一部が同じものを探します。時間切れを長くすると、つながるまでの時間も長くなることがあります。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　ブラウザーと HTTP]({{ '/features/pad-actions-browser-http/' | relative_url }})

## 関連するレシピ

- [パスワードをフローに書かずに Web にサインインする]({{ '/recipes/web-login/' | relative_url }})
- [Web ページの表示を待ってから操作する]({{ '/recipes/web-wait-load/' | relative_url }})
- [アプリを起動して、画面が出てから操作する]({{ '/recipes/app-launch-wait/' | relative_url }})

## 関連するエラー

- [ブラウザーを制御することができませんでした]({{ '/errors/browser-control-failed/' | relative_url }})
- [ブラウザーとの通信が失敗しました（拡張機能のエラー）]({{ '/errors/browser-extension/' | relative_url }})
