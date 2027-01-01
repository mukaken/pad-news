---
layout: post
title: "アプリを起動して、画面が出てから操作する"
date: 2026-12-25 16:39:00 +0900
group: app
categories: [recipes]
summary: "起動のあとに決まった秒数を待つのをやめ、ウィンドウや入力欄が出るまで待ってから操作します。"
sources:
  - title: "システムのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/system"
  - title: "UI オートメーションのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/uiautomation"
  - title: "条件のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "ウィンドウを確実に手前に出す（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/ensure-windows-become-focused"
---

PC の調子で起動にかかる時間が変わっても、止まらないフローにします。すでに起動しているときの分岐も入れます。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **プロセスが次の場合**：「プロセス名」にアプリのプロセス名を入れ、動いているかを調べます。動いていれば、起動を飛ばして **ウィンドウにフォーカスする** で手前に出します。
   {% include shot.html file="features/system/01-if-process.webp" alt="「プロセスが次の場合」の設定画面" w="618" h="418" %}
2. **Else** の中に **アプリケーションの実行** を置きます。
   {% include shot.html file="features/system/03-run-application.webp" alt="「アプリケーションの実行」の設定画面" w="618" h="506" %}
   - 「アプリケーション パス」に、アプリの実行ファイルを指定します。
   - 「アプリケーション起動後」を「アプリケーションの読み込みを待機」に変えます。
3. **ウィンドウを待機する**：
   {% include shot.html file="features/ui-automation/15-wait-for-window.webp" alt="「ウィンドウを待機する」の設定画面" w="582" h="401" %}
   - 「ウィンドウの検索」を「タイトルやクラスごと」に変え、「ウィンドウ タイトル」に `販売管理*` のように入れます。`*` は、何が続いてもよいという意味です。
   - 「ウィンドウが次の状態になるまで待機」は「開く」のままです。
   - 「ウィンドウが開いたらフォーカスする」と「タイムアウト エラーで失敗しました」をオンにします。
4. **ウィンドウ コンテンツを待機**：最初に操作する入力欄を「UI 要素」に指定し、それが出るまで待ちます。
   {% include shot.html file="features/ui-automation/01-wait-for-window-content.webp" alt="「ウィンドウ コンテンツを待機」の設定画面" w="582" h="395" %}
5. **ウィンドウ内のテキスト フィールドに入力する** や **ウィンドウ内のボタンを押す** で操作します。

## 設定のポイント

- プロセス名は、タスク マネージャーの「詳細」タブで調べられます。`notepad.exe` なら、`.exe` を除いた `notepad` です。
- 同じアプリをいくつも開くときは、1の分岐を使わず、毎回2で起動します。2の「生成された変数」で `WindowHandle` をオンにし（最初はオフです）、3の「ウィンドウの検索」を「ウィンドウのインスタンス/ハンドルごと」にして `%WindowHandle%` を入れます。今開いたウィンドウだけを指定できます。

## つまずきやすいところ

- **起動中のロゴ画面を、本物の画面とまちがえることがあります**。タイトルが同じなら、3だけでは足りません。4で入力欄が出るのを待ちます。
- **管理者として動くアプリは、そのままでは操作できません**。PAD も管理者として動かす必要があります。
- **待つアクションは、最初の設定では無期限です**。「タイムアウト エラーで失敗しました」を必ずオンにします。
- タイトルに日付やファイル名が入るアプリでは、変わらない部分だけを書き、残りを `*` にします。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　システム]({{ '/features/pad-actions-system/' | relative_url }})
- [PADのアクション一覧　UI オートメーション]({{ '/features/pad-actions-ui-automation/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})

## 関連するレシピ

- [ときどき出る確認画面を閉じる]({{ '/recipes/app-popup-close/' | relative_url }})
- [ボタンを選べないアプリをキーボードで操作する]({{ '/recipes/app-keyboard/' | relative_url }})
- [Web ページの表示を待ってから操作する]({{ '/recipes/web-wait-load/' | relative_url }})

## 関連するエラー

- [ウィンドウを取得できません]({{ '/errors/window-not-found/' | relative_url }})
- [アプリケーションを実行できない、ファイルを開けない]({{ '/errors/run-application-failed/' | relative_url }})
- [アクションはタイムアウトの秒数以内に完了しませんでした]({{ '/errors/ui-timeout/' | relative_url }})
