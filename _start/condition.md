---
layout: start
title: "PAD入門5　条件で動きを変える：If を使う"
short: "条件で動きを変える：If を使う"
date: 2027-01-01 08:04:00 +0900
step: 5
categories: [start]
summary: "「名前が空なら、別のメッセージを出す」。4回目のフローに If と Else を足して、場合によって動きが変わるフローにします。"
sources:
  - title: "条件の使い方（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/use-conditionals"
  - title: "条件のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "フロー コントロールのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
---

4回目のフローは、名前を入れずに `OK` を押しても「 さん、こんにちは！」と出てしまいます。「もし空だったら」を足して直します。

項目の名前は 2612 版の日本語の画面に合わせています。使うアクションは1つずつ 2612 で動かしましたが、設定はこの記事と違います。この手順を通しで動かした確認は、まだしていません。
{: .muted}

## If のしくみ

- **If**：条件に合ったら、中のアクションを動かします。
- **Else**：条件に合わなかったら、こちらを動かします。なくてもかまいません。
- **End**：ここまでが If の中、という印です。If を置くと一緒に付きます。

## できあがりの形

<ol class="flow">
<li>入力ダイアログを表示</li>
<li>If<small>UserInput が空である</small></li>
<li class="in">メッセージを表示<small>「名前が入っていません」と出す</small></li>
<li>Else</li>
<li class="in">メッセージを表示<small>「（名前）さん、こんにちは！」と出す</small></li>
<li>End</li>
</ol>

## 作り方

1. 「あいさつ」をフロー デザイナーで開きます。
2. `If` を探し、「入力ダイアログを表示」と「メッセージを表示」の間にドラッグします。

   {% include shot.html file="features/conditionals/05-if.webp" alt="「If」の設定画面" w="658" h="388" %}

   | 項目 | 入れるもの |
   |---|---|
   | 最初のオペランド | `%UserInput%` |
   | 演算子 | 空である |
   | 2 番目のオペランド | 何も入れない（「空である」では使いません） |

   「オペランド」は比べる値、「演算子」は比べ方のことです。「保存」を押すと、If と End が並びます。
3. If と End の間に、`メッセージを表示` を1つ置きます。「表示するメッセージ」は `名前が入っていません` にして、常に手前に表示する設定もオンにします。
4. 3のすぐ下に、`Else` を置きます。
5. もとからあった「メッセージを表示」（こんにちは）を、Else と End の間へドラッグします。

できあがりの形と、並びと字下げが同じになっているかを見比べます。

## 動かす

2回動かして、両方の道を確かめます。

1. 名前を入れずに `OK` を押します。「名前が入っていません」と出れば合っています。
2. 名前を入れて `OK` を押します。あいさつが出れば合っています。

条件を使ったフローでは、合う場合と合わない場合の両方を試すのがコツです。最後に「保存」を押します。

## 「キャンセル」を押されたら終わりにする

1の「入力ダイアログを表示」のすぐ下に、もう1つ If を足します。

- 最初のオペランド：`%ButtonPressed%`
- 演算子：と等しい (=)
- 2 番目のオペランド：`Cancel`

この If と、一緒に付いた End の間に「フローを停止する」を置きます。日本語の画面でも、`%ButtonPressed%` に入るのは英語の `Cancel` です。画面のボタンも、英語で `Cancel` と出ることがあります。

動かして `Cancel` を押し、何も出ずに終わることを確かめたら、「保存」を押します。

「メッセージを表示」も、押したボタンの名前を変数に入れます。2つ目からは `ButtonPressed2` のように番号が付くことがあるので、「入力ダイアログを表示」の「生成された変数」で名前を確かめてください。

## うまくいかないとき

- **いつも Else の方に進む**：最初のオペランドが `%UserInput%` になっているかを見ます。`%` がないとただの文字として扱われ、空になりません。
- **ほかの条件を作ったら、いつも合わない**：同じ種類の値どうしを比べているかを見ます。文字と数値のように種類が違うと、条件はいつも「合わない」になります。
- **「End」が足りないと言われる**：If か End の片方だけを消しています。[直し方]({{ '/errors/block-end-missing/' | relative_url }})

## もっとくわしく

- [条件・ループ・フロー コントロールのアクション]({{ '/features/pad-actions-flow-control/' | relative_url }})：条件が3つ以上あるときの Else if や Switch
- [動かす前に、使う人に選んでもらう]({{ '/recipes/flow-ask-user/' | relative_url }})：一覧から選ぶ画面の作り方
