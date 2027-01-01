---
layout: post
title: "パスワードをフローに書かずに Web にサインインする"
date: 2026-12-25 16:27:00 +0900
group: web
categories: [recipes]
summary: "ユーザー名とパスワードを資格情報として別に保存し、動かすときにだけ取り出します。"
sources:
  - title: "Power Automate シークレット変数のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/powerautomatesecretvariables"
  - title: "ブラウザー自動化のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/webautomation"
  - title: "パスワードを使う（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/use-passwords"
  - title: "Web ページの自動化（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/automation-web"
---

パスワードを「変数の設定」に書くと、フローを開いた人に見えてしまいます。Power Automate の資格情報に入れておき、使うときだけ取り出します。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

{% include plan-line.html plan="paid" %}

1. Power Automate のポータルで、サイトのユーザー名とパスワードを資格情報として作っておきます。
2. **認証情報の取得**：作った資格情報を選びます。結果は `%Credential%` に入ります。
3. **新しい Microsoft Edge を起動**：「初期 URL」にサインイン画面のアドレスを入れます。
   {% include shot.html file="features/browser-automation/06-launch-new-microsoft-edge.webp" alt="「新しい Microsoft Edge を起動」の設定画面" w="582" h="471" %}
4. **Web ページ内のテキスト フィールドに入力する**：ユーザー名の欄に `%Credential.Username%` を入れます。
   {% include shot.html file="features/browser-automation-web-form-filling/02-populate-text-field-on-web-page.webp" alt="「Web ページ内のテキスト フィールドに入力する」の設定画面" w="582" h="481" %}
5. **Web ページ内のテキスト フィールドに入力する**：パスワードの欄に `%Credential.Password%` を入れます。
6. **Web ページのボタンを押します**：サインインのボタンを押します。
7. **Web ページのコンテンツを待機**：サインインした人だけに出る部品（名前やログアウトのボタン）が出るまで待ちます。
   {% include shot.html file="features/browser-automation/02-wait-for-web-page-content.webp" alt="「Web ページのコンテンツを待機」の設定画面" w="582" h="442" %}

## 資格情報を使えないとき

{% include plan-line.html plan="free" %}

資格情報を使うには、Power Automate Premium か試用版が必要です。使えないときは、次の2つがあります。

- **動かすたびに入力してもらう**：「入力ダイアログを表示」の「入力の種類」を「パスワード」にします。打った文字は画面に出ません。ただし、結果の `%UserInput%` はふつうのテキストです。変数の一覧で右クリックし、「機密情報としてマーク」を選んでおきます。
- **アクションの欄に直接入れる**：入力するアクションの「テキスト」の左にある切り替えで、暗号化して保存する入力方法を選べます。この値は、保存した PC でしか使えません。

## つまずきやすいところ

- **変数に「機密」の印を付けても、フローに直接書いたパスワードは守れません**。公式の説明でも、「変数の設定」などに書かないよう案内されています。
- **スマートフォンの確認コードなど、2段階認証は自動化しません**。人がサインインを済ませたブラウザーに、あとからつなぐ方法を使います。
- **パスワードの間違いを繰り返すと、アカウントが止められることがあります**。サインインのアクションには、自動の再試行を付けません。
- すでにサインイン済みだと、入力欄が出ません。最初に「Web ページに次が含まれる場合」で、入力欄があるときだけ4から6を動かします。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　セキュリティと環境]({{ '/features/pad-actions-security-environment/' | relative_url }})
- [PADのアクション一覧　ブラウザーと HTTP]({{ '/features/pad-actions-browser-http/' | relative_url }})

## 関連するレシピ

- [すでに開いているブラウザーのタブを操作する]({{ '/recipes/web-attach-tab/' | relative_url }})
- [Web ページの表示を待ってから操作する]({{ '/recipes/web-wait-load/' | relative_url }})
- [動かす前に、使う人に選んでもらう]({{ '/recipes/flow-ask-user/' | relative_url }})

## 関連するエラー

- [資格情報の取得に失敗しました]({{ '/errors/credential-get-failed/' | relative_url }})
- [セレクターを含む要素が見つかりません]({{ '/errors/web-element-not-found/' | relative_url }})
