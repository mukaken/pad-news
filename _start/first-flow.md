---
layout: start
title: "PAD入門4　最初のフローを作る：名前を聞いて、あいさつする"
short: "最初のフローを作る：名前を聞いて、あいさつする"
date: 2027-01-01 08:03:00 +0900
step: 4
categories: [start]
summary: "アクションを2つ置くだけの、最初のフローです。名前を入力してもらい、その名前を使ってあいさつを出します。変数の使い方がここで分かります。"
sources:
  - title: "メッセージ ボックスのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/display"
  - title: "アクションペインとアクションの設定（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-pane"
  - title: "変数と%表記（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation"
  - title: "変数の管理と変数ペイン（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/manage-variables"
---

アクションを2つ置いて、最初のフローを動かします。ファイルには何もしないので、何度間違えても困りません。

項目の名前は 2612 版の日本語の画面に合わせています。使うアクションは1つずつ 2612 で動かしましたが、設定はこの記事と違います。この手順を通しで動かした確認は、まだしていません。
{: .muted}

## できあがりの形

<ol class="flow">
<li>入力ダイアログを表示<small>名前を聞く</small></li>
<li>メッセージを表示<small>「（名前）さん、こんにちは！」と出す</small></li>
</ol>

## 1. 名前を聞く

3回目で作った「あいさつ」の、フロー デザイナーの画面を使います。まだない人は、コンソールの「新しいフロー」で `あいさつ` という名前のフローを作ります（Power Fx の設定が出たら、オフのまま）。

左の検索欄に `入力ダイアログ` と入れ、「入力ダイアログを表示」をダブルクリックします。

{% include shot.html file="features/message-boxes/02-display-input-dialog.webp" alt="「入力ダイアログを表示」の設定画面" w="582" h="476" %}

| 項目 | 入れるもの |
|---|---|
| 入力ダイアログのタイトル | `あいさつ` |
| 入力ダイアログ メッセージ | `お名前を入力してください` |
| 入力ダイアログを常に手前に表示する | オン |

ほかはそのままにして「保存」を押します。

設定の画面の下にある「生成された変数」を見てください。`UserInput` は、入力された文字が入る箱です。`ButtonPressed` には、押したボタンの名前が入ります。PAD が自動で用意するので、自分で作る必要はありません。

## 2. あいさつを出す

`メッセージを表示` を探してダブルクリックします。1のアクションの下に置きます。

| 項目 | 入れるもの |
|---|---|
| メッセージ ボックスのタイトル | `あいさつ` |
| 表示するメッセージ | `%UserInput% さん、こんにちは！` |
| メッセージ ボックスを常に手前に表示する | オン |

「保存」を押します。

`%` で囲んだところが、変数の中身に置きかわります。`%` は半角で入れます。手で打たずに、欄の右上に出る `{x}` のボタンから `UserInput` を選ぶこともできます。

## 3. 動かす

1. 上の「実行」を押します。
2. 出てきた画面に名前を入れて、`OK` を押します。
3. 入れた名前であいさつが出たら、成功です。`OK` を押すとフローが終わります。

右の「変数」を見ると、`UserInput` の横に、いま入れた名前が残っています。思ったとおりに動かないときは、ここで中身を見ます。

最後に、上の「保存」でフローを保存します。

## うまくいかないとき

- **名前ではなく `UserInput` という文字が出る**：両側に半角の `%` が付いているかを見ます。全角の `％` では置きかわりません。
- **「変数 '…' が存在しません。」と出る**：名前の打ち間違いです。`{x}` から選び直します。[くわしい直し方]({{ '/errors/variable-not-found/' | relative_url }})
- **画面が出てこない**：ほかのウィンドウの後ろに隠れていることがあります。「常に手前に表示する」をオンにします。

## やってみよう

- あいさつの文を、自分の言葉に変えてみます。
- 「メッセージ ボックス アイコン」を「情報」に変えて、もう一度動かしてみます。

## もっとくわしく

- [変数・データ型・式・Power Fx]({{ '/features/pad-features-variables/' | relative_url }})：変数の種類と、式の書き方
- [ダイアログ・マウス・クリップボードのアクション]({{ '/features/pad-actions-dialog-mouse-clipboard/' | relative_url }})：人に聞く画面の種類
