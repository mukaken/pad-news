---
layout: post
title: "ボタンを選べないアプリをキーボードで操作する"
date: 2026-12-25 16:40:00 +0900
group: app
categories: [recipes]
summary: "画面の部品をうまく指定できないときは、ショートカット キーと Tab キーで進めます。日本語の入力はクリップボードを使います。"
sources:
  - title: "UI オートメーションのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/uiautomation"
  - title: "マウスとキーボードのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/mouseandkeyboard"
  - title: "クリップボードのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/clipboard"
  - title: "キーボードショートカットでアプリを操作する（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/automate-applications-keyboard-shortcuts"
---

古い業務アプリや遠隔操作の画面では、ボタンや入力欄を UI 要素として選べないことがあります。人がキーボードだけで操作できるなら、同じ順番でキーを送れば動かせます。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. マウスを使わずに操作できるかを、自分の手で試します。押したキーの順番を書き出します。
2. **ウィンドウにフォーカスする**：対象のウィンドウを手前に出します。
3. **キーの送信**：「キーの送信先」は「フォアグラウンド ウィンドウ」のままにし、「送信するテキスト」にキーを書きます。
   {% include shot.html file="features/mouse-and-keyboard/07-send-keys.webp" alt="「キーの送信」の設定画面" w="582" h="503" %}
4. 画面が切り替わる操作のあとには、**ウィンドウを待機する** を置きます。

## キーの書き方

| 押すキー | 書き方 |
|---|---|
| Enter | `{Enter}` |
| Tab を3回 | `{Tab}{Tab}{Tab}` |
| Ctrl + S | `{Control}({S})` |
| Alt + F4 | `{Alt}({F4})` |
| 下の矢印 | `{Down}` |

書き方が分からないキーは、「特殊キーの挿入」と「修飾キーの挿入」から選べます。

## 日本語を入力する

キーの送信で日本語を打つと、日本語入力（IME）の状態で結果が変わることがあります。貼り付けのほうが確実です。

1. **クリップボード テキストを設定**：入力したい文字の変数を入れます。
   {% include shot.html file="features/clipboard/02-set-clipboard-text.webp" alt="「クリップボード テキストを設定」の設定画面" w="582" h="393" %}
2. **キーの送信**：`{Control}({V})` を送ります。

## つまずきやすいところ

- **別のウィンドウが手前にあると、そちらにキーが送られます**。1つの画面を操作するごとに、2を入れ直します。2だけでは手前に出ないアプリもあります。そのときは、2のあとに「マウス クリックの送信」の「マウスの移動」をオンにして、ウィンドウの中を1回クリックします。動いている間は、PC にさわらないようにします。
- **キーが抜けるときは、間隔を空けます**。「キー入力の間隔の遅延」の `10` を `50` や `100` に増やします。単位はミリ秒です。
- **修飾キーは、両方のキーを波かっこで囲みます**。`Ctrl+S` と書くと、その文字が入力されます。
- **丸かっこを含む文字を送るフローは、2612 で確かめ直してください**。丸かっこや波かっこが正しく入力されない問題が、2612 で直りました。
- パスワードを送るときは、「送信するテキスト」に直接書かず、「認証情報の取得」の値を使います。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　UI オートメーション]({{ '/features/pad-actions-ui-automation/' | relative_url }})
- [PADのアクション一覧　ダイアログ・マウス・クリップボード]({{ '/features/pad-actions-dialog-mouse-clipboard/' | relative_url }})

## 関連するレシピ

- [アプリを起動して、画面が出てから操作する]({{ '/recipes/app-launch-wait/' | relative_url }})
- [画面や画像の文字を OCR で読み取る]({{ '/recipes/app-ocr-read/' | relative_url }})
- [ときどき出る確認画面を閉じる]({{ '/recipes/app-popup-close/' | relative_url }})

## 関連するエラー

- [エラーは出ないのに、クリックや入力が効かない]({{ '/errors/ui-click-no-effect/' | relative_url }})
- [アプリの権限が違うとき、画面がロックされているとき（UIPI）]({{ '/errors/app-elevated/' | relative_url }})
- [Java のアプリの部品を取れない]({{ '/errors/java-elements/' | relative_url }})
