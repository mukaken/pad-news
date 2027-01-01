---
layout: post
title: "Web からファイルをダウンロードして決まった場所に保存する"
date: 2026-12-25 16:29:00 +0900
group: web
categories: [recipes]
summary: "アドレスが分かっているなら直接保存します。ボタンを押すしかないときは、ダウンロード フォルダーで待って移します。"
sources:
  - title: "HTTPのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/web"
  - title: "システムのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/system"
  - title: "ブラウザー自動化のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/webautomation"
  - title: "ファイルのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "Web ページの自動化（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/automation-web"
  - title: "ブラウザーの保存、開く、アップロードの画面を操作する（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/automate-browser-prompts"
---

ファイルのアドレスが決まっているかどうかで、作り方が2つに分かれます。先に1つ目を試します。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## アドレスが分かっているとき

1. **Web からダウンロードします**：「URL」にファイルのアドレスを入れます。
   {% include shot.html file="features/http/02-download-from-web.webp" alt="「Web からダウンロードします」の設定画面" w="582" h="417" %}
   - 「応答を保存します」を「ディスクに保存します (ファイル用)」に変えます。
   - 「宛先フォルダー」に保存先を指定します。結果は `%DownloadedFile%` に入ります。

名前も自分で決めたいときは、「ファイル名」を「完全なパス (宛先フォルダー + カスタム ファイル名) を指定します」に変えます。

## ボタンを押してダウンロードするとき

1. **Windows 環境変数を取得**：「環境変数名」に `USERPROFILE` を入れます。`%EnvironmentVariableValue%\Downloads` が、ふつうのダウンロード先です。
   {% include shot.html file="features/system/07-get-windows-environment-variable.webp" alt="「Windows 環境変数を取得」の設定画面" w="618" h="418" %}
2. **Web ページのボタンを押します**：ダウンロードのボタンを押します。
3. **ファイルを待機します**：1のフォルダーに、目的のファイルができるまで待ちます。「タイムアウト エラーで失敗しました」をオンにします。
   {% include shot.html file="features/file/02-wait-for-file.webp" alt="「ファイルを待機します」の設定画面" w="618" h="418" %}
4. **ファイルの移動**：保存したい場所へ移します。毎回同じ名前なら、「ファイルが存在する場合」を「上書き」に変えます。既定の「何もしない」だと、2回目から移らずに残ります。
   {% include shot.html file="features/file/04-move-file.webp" alt="「ファイルの移動」の設定画面" w="582" h="393" %}

ファイル名が毎回変わるときは、「いちばん新しいファイルを1つだけ使う」と組み合わせます。

## つまずきやすいところ

- **サインインが必要なファイルは、1つ目の方法では取れないことがあります**。ブラウザーのサインインの状態とは別に取りに行くためです。中身がサインイン画面の HTML になっていないかを確かめます。
- **「名前を付けて保存」の画面が出ると、ブラウザーのアクションでは操作できません**。ブラウザーの設定で、ダウンロードの前に保存先を確認しないようにしておきます。
- **「Web ページのダウンロード リンクをクリック」は使いません**。サポートが終わった Internet Explorer でしか動きません。
- **前回のファイルが残っていると、古いほうを使ってしまいます**。3の待機がすぐに終わり、新しいほうは名前に `(1)` が付いて残ります。2の前に、同じ名前の古いファイルを移すか削除しておきます。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　ブラウザーと HTTP]({{ '/features/pad-actions-browser-http/' | relative_url }})
- [PADのアクション一覧　システム]({{ '/features/pad-actions-system/' | relative_url }})
- [PADのアクション一覧　ファイルとフォルダー]({{ '/features/pad-actions-file-folder/' | relative_url }})

## 関連するレシピ

- [ファイルができるまで待つ]({{ '/recipes/file-wait/' | relative_url }})
- [いちばん新しいファイルを1つだけ使う]({{ '/recipes/file-latest/' | relative_url }})
- [パスワードをフローに書かずに Web にサインインする]({{ '/recipes/web-login/' | relative_url }})

## 関連するエラー

- [Web からダウンロードできませんでした]({{ '/errors/web-download-failed/' | relative_url }})
- [Web ページのリンクやボタンを押せない]({{ '/errors/web-click-failed/' | relative_url }})
