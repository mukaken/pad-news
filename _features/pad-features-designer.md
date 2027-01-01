---
layout: post
title: "PADの機能一覧　フローデザイナー"
date: 2026-12-24 11:29:00 +0900
group: functions
categories: [features]
summary: "アクションを並べてフローを作る画面の、各部分の役割と便利な機能をまとめました。"
sources:
  - title: "フローデザイナー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/flow-designer"
  - title: "アクションペインとアクションの設定（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-pane"
  - title: "ワークスペース（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/designer-workspace"
  - title: "フローチャートモード（プレビュー）（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/flowchart-flow-designer"
  - title: "資産ライブラリ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/assets-library"
  - title: "カスタムフォーム（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/custom-forms"
  - title: "条件の使い方（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/use-conditionals"
  - title: "ループの使い方（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/use-loops"
---

フローを組み立てる画面です。左にアクションの一覧、真ん中にフロー、右に変数や UI 要素が並びます。

{% include shot.html file="features/screens/designer.webp" alt="フロー デザイナーの画面。左にアクション、真ん中にフロー、右に変数" w="1512" h="762" max="1000" %}

画像は、バージョン 2612 の画面で、Microsoft の見本のフローを開いています。名前や環境名などは、灰色で隠しています。押すと大きく表示できます。

## アクションペイン

- 名前の一部（2文字以上）で検索できます。
- よく使うものに印を付けると「お気に入り」にまとまります。
- ダブルクリックかドラッグで、フローに追加します。
- 使える環境では、Copilot が次のアクションを提案します。

## アクションの設定

- **入力パラメーター**：値を直接書くか、変数を選びます。
- **生成された変数**：結果が入る変数です。使わないものはオフにできます。
- **エラー発生時**：失敗したときの動きを決めます。
- **名前とメモ**：2609 から、アクションに自分で名前を付けたり、メモを書いたりできます。
- **有効と無効**：右クリックで切り替えます。無効にしたアクションは飛ばされます。そのアクションで初めて作る変数は隠れるので、ほかのアクションで使っていると、エラーになることがあります。
- **ログ**：2610 から、アクションごとに、エラー以外のログを残さないようにできます。
- **入力の補完**：2612 から、Power Fx を使わないフローで式の候補が出るようになりました。

## ワークスペース

- **並べ替え**：アクションをドラッグして順番を変えます。
- **コピーと貼り付け**：別のサブフローや、別のデザイナーの画面にも貼り付けられます。使っている UI 要素と画像も一緒にコピーされます。別の PC などに貼り付けるときは、PAD のバージョンをそろえます。違うバージョンでは、うまく読み取れないことがあります。
- **サブフロー**：処理を分けてタブで管理します。Main は必ず先頭にあります。名前順や作成順、好きな順に並べられます。
- **検索**：Ctrl+F で、文字やアクション、変数を探します。
- **行への移動**：指定した行に飛びます。
- **ここから実行**：アクションを右クリックして選ぶと、そのアクションから動きます。前のアクションは実行されません。条件、ループ、「ブロック エラー発生時」の中からは始められません。
- **保存**：Ctrl+S で保存します。名前を付けて保存もできます。

## フローチャートモード（プレビュー）

フローを図でつないで表示する見せ方です。2607 で加わりました。地域ごとに順に提供されているため、まだ出ないことがあります。「表示」メニューで、いつもの並びと切り替えられます。中身は同じフローなので、どちらで直しても反映されます。エラーがあるフローでは切り替えられません。

{% include shot.html file="features/screens/designer-view-menu.webp" alt="「表示」メニュー。フロー チェッカー、変数、UI 要素、画像、フローチャート モードなどが並ぶ" w="560" h="290" max="560" %}

## 右側のペイン

右端のアイコンか「表示」メニューで切り替えます。

- **変数**：変数の値を見たり、名前を変えたりします。くわしくは[変数の記事]({{ '/features/pad-features-variables/' | relative_url }})へ。
- **UI 要素**：操作する部品を管理します。くわしくは[UI 要素の記事]({{ '/features/pad-features-ui-elements/' | relative_url }})へ。
- **画像**：画像認識で使う画像を管理します。

## 資産ライブラリ

{% include plan-line.html plan="mixed" text="標準のコネクタは、無料の職場または学校アカウントでも使えます。カスタムアクション、UI 要素コレクション、プレミアムのコネクタには Premium が必要です。" %}

デザイナーの右上から開きます。標準にない部品をフローに足す場所です。

{% include shot.html file="features/screens/designer-toolbar.webp" alt="デザイナーの上のボタン。レコーダー、資産ライブラリ、フロー内を検索する" w="574" h="73" max="574" %}

- **カスタムアクション**：組織で作ったアクションです。
- **UI 要素コレクション**：共有された UI 要素のまとまりです。
- **コネクタ**：クラウドのサービスにつなぐアクションです。

## カスタムフォーム

「カスタム フォームを表示」アクションで使う画面を、専用のデザイナーで作れます。並べられる部品は次のとおりです。

- **入力**：テキスト、数値、日付、時刻、オンとオフの切り替え、選択肢、ファイル
- **表示**：文字、画像
- **ボタン**：送信、URL を開く

## ほかの人が開いているかの表示

{% include plan-line.html plan="paid" text="フローの共有に必要です。" %}

2605 から、同じフローを開いているほかの人が、画面にアイコンで表示されます。変更が自動で合わさるわけではなく、最後に保存した人の内容で上書きされます。

アクションの中身は、[機能一覧のまとめ]({{ '/features/pad-features-index/' | relative_url }})からグループごとの記事に進めます。止まる原因を調べる機能は[デバッグとテストの記事]({{ '/features/pad-features-debug-test/' | relative_url }})にあります。

## 関連するエラー

- [構文エラーです]({{ '/errors/syntax-error/' | relative_url }})
- [End ステートメントがありません]({{ '/errors/block-end-missing/' | relative_url }})
- [フローを保存できない、作れない、一覧に出ない]({{ '/errors/save-create-error/' | relative_url }})
