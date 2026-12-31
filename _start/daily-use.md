---
layout: start
title: "PAD入門8　ふだん使いにする：保存、実行、次に作るもの"
short: "ふだん使いにする：保存、実行、次に作るもの"
date: 2027-01-01 08:07:00 +0900
step: 8
categories: [start]
summary: "作ったフローを、コンソールやショートカットから毎日使えるようにします。「下書き」と「公開」の違いと、次に作るものの選び方もまとめました。"
sources:
  - title: "コンソール（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/console"
  - title: "バージョン管理（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/version-control"
  - title: "キーボードショートカットからの実行（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-desktop-flows-via-keyboard-shortcuts"
  - title: "URL とショートカットからの実行（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-desktop-flows-url-shortcuts"
  - title: "フローの記録（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/recording-flow"
  - title: "Take your first steps with Power Automate desktop app（Microsoft Learn の無料教材・英語）"
    url: "https://learn.microsoft.com/en-us/training/modules/pad-first-steps/"
  - title: "Build your first Power Automate for desktop flow（Microsoft Learn の無料教材・英語）"
    url: "https://learn.microsoft.com/en-us/training/modules/build-first-desktop-flow/"
---

フローは、動かしてこそ役に立ちます。最後の回では、作ったものをふだんの作業に入れて、次に作るものを決めます。

## 保存と「公開」

フロー デザイナーで「保存」を押して閉じると、コンソールの「自分のフロー」に並びます。

職場または学校アカウントの環境によっては、「保存」のほかに「公開」のボタンが出ます。この場合は、次のように分かれます。

- **保存（ドラフトの保存）**：下書き（ドラフト）が残ります。フロー デザイナーの外からは動きません。
- **公開**：コンソールから動くのは、公開した内容です。

直したのに動きが変わらないときは、「公開」を忘れていないかを見ます。「公開」といっても、ほかの人に見えるようになるわけではありません。人に渡すのは、別の「共有」という機能です。

## 毎日の動かし方

- **コンソールから**：フローの行にある実行のボタンを押します。
- **キーボードから**：フローを右クリックして「プロパティ」を開き、キーを決めます。F キー1つか、Ctrl・Shift・Alt などとほかのキーの組み合わせが使えます。
- **デスクトップのアイコンから**：フローを右クリックして、「デスクトップ ショートカットを作成」を選びます。動かす前に、確認の画面が出ます。知らないうちに動かされるのを防ぐものなので、消さずに使ってください。

どの方法でも、PC に自分でサインインして、PAD にもサインインしている必要があります。フローが動いている間は、マウスとキーボードに触らない方が安全です。

## 本番で使う前に

- コピーしたファイルで、先に試します。
- 削除、上書き、送信をするアクションは、いちばん最後に足します。
- パスワードは、フローの中に直接書かないようにします。

これは、このサイトの考えです。

## 操作を記録して作る方法もある

フロー デザイナーの「レコーダー」は、自分のマウスとキーボードの操作を記録して、アクションに変えます。アプリや Web の画面を動かすフローの下書きに向いています。条件とくり返しは記録できないので、5回目と6回目のやり方で、あとから足します。

- [レコーダーと、アプリ・Web の自動化]({{ '/features/pad-features-recorder/' | relative_url }})

## 次に作るものを選ぶ

自分の仕事に近いものを1つ選んで、そのまま作ってみるのがおすすめです。

| やりたいこと | 次に読むレシピ |
|---|---|
| Excel に毎回1行ずつ足したい | [Excel の最後の行の下に1行追記する]({{ '/recipes/excel-append-row/' | relative_url }}) |
| Excel の表を上から順に処理したい | [Excel を1行ずつ処理する]({{ '/recipes/excel-loop-rows/' | relative_url }}) |
| ファイルを自動で片付けたい | [ファイル名を見てフォルダーに振り分ける]({{ '/recipes/file-sort-folder/' | relative_url }}) |
| Web の表を Excel に入れたい | [Web ページの表を Excel に書き出す]({{ '/recipes/web-table-to-excel/' | relative_url }}) |
| メールの添付ファイルを保存したい | [Outlook の添付ファイルをまとめて保存する]({{ '/recipes/mail-save-attachments/' | relative_url }}) |
| PDF をまとめたい | [PDF を1つにまとめる・必要なページだけ取り出す]({{ '/recipes/pdf-merge-split/' | relative_url }}) |

ほかの作業は、[逆引きレシピの一覧]({{ '/recipes/' | relative_url }})から探せます。

## 力試しと、公式の教材

- [PADの練習問題]({{ '/quiz/' | relative_url }})：「レベル」を「初級」にすると、70問あります。
- [Take your first steps with Power Automate desktop app](https://learn.microsoft.com/en-us/training/modules/pad-first-steps/)：Microsoft の無料教材です（英語）。画面の説明から、簡単なフローを作るところまであります。
- [Build your first Power Automate for desktop flow](https://learn.microsoft.com/en-us/training/modules/build-first-desktop-flow/)：同じく無料教材です（英語）。操作の記録も練習できます。
