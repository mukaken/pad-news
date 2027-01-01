---
layout: post
title: "うまくいくまで何回かやり直す"
date: 2026-12-25 16:44:00 +0900
group: flow
categories: [recipes]
summary: "通信の遅れなど、もう一度試せば直る失敗に備えます。1つのアクションだけ、まとまり全体、結果を見てやり直す、の3通りです。"
sources:
  - title: "フロー コントロールのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "変数のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "条件のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "エラーの処理（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors"
---

たまにしか起きない失敗は、少し待ってやり直すだけで通ることがよくあります。やり直してよい処理かどうかを、先に考えます。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 1つのアクションをやり直す

1. アクションの設定画面で「エラー発生時」を押します。
2. 「エラーが発生した場合にアクションを再試行する」をオンにし、回数と間隔（秒）を決めます。

既定は、1回、2秒の間隔です。やり直しても失敗したときの動きは、その下の「フロー実行を続行する」か「スロー エラー」で決めます。

## まとまり全体をやり直す

「画面を開いて、入力して、ボタンを押す」のように、途中からではやり直せないときに使います。

1. **ブロック エラー発生時** で、やり直したい範囲を囲みます。
   {% include shot.html file="features/flow-control/08-on-block-error.webp" alt="「ブロック エラー発生時」の設定画面" w="668" h="539" %}
2. 「再試行ポリシー」を「固定」に変え、回数と間隔を決めます。失敗すると、ブロックの最初からやり直します。

「指数」を選ぶと、やり直すたびに待つ時間が長くなります。相手のサーバーが混んでいるときに向いています。

## 結果を見てやり直す

エラーにはならないけれど、まだ準備ができていない、というときの作り方です。

1. **変数の設定**：変数 `Done` に `%False%` を入れます。
2. **Loop**：「開始値」`1`、「終了」`5`、「増分」`1` にします。
   {% include shot.html file="features/loops/02-loop.webp" alt="「Loop」の設定画面" w="658" h="378" %}
   1. 状態を調べます。よければ `Done` を `%True%` に変え、**ループを抜ける** で終わります。
   2. **待機** を `30` 秒置きます。
3. **If**：`%Done%` が「と等しい (=)」`%False%` のとき、知らせて止めます。

## つまずきやすいところ

- **送信、登録、支払いは、自動でやり直しません**。相手には届いているのに返事だけが遅れた、というときに、同じものが2回送られます。やり直す前に、済んでいるかを調べる手順を入れます。
- **いつも同じところで失敗するなら、やり直しでは直りません**。待ち方や、部品の指定を見直します。
- **両方に再試行を付けると、アクションの設定が先に働きます**。そのあとで、ブロックのやり直しになります。回数が掛け算になり、長く待つことがあります。
- Web や画面の操作では、やり直すより先に、部品が出るのを待つアクションを入れるほうが効きます。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})
- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})

## 関連するレシピ

- [Web ページの表示を待ってから操作する]({{ '/recipes/web-wait-load/' | relative_url }})
- [1件失敗しても、残りの処理を続ける]({{ '/recipes/flow-skip-error/' | relative_url }})
- [エラーのときに画面の画像を付けてメールで知らせる]({{ '/recipes/flow-notify-error/' | relative_url }})

## 関連するエラー

- [止まらないフローにする（エラー処理の基本）]({{ '/errors/error-handling/' | relative_url }})
