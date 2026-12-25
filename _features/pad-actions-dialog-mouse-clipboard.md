---
layout: post
title: "PADのアクション一覧　メッセージ ボックス・マウスとキーボード・クリップボード"
date: 2026-12-24 11:51:00 +0900
group: actions
categories: [features]
summary: "人に確認や入力を求める画面、マウスとキーの操作、クリップボードの読み書きをするアクション23個です。"
sources:
  - title: "メッセージ ボックスのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/display"
  - title: "マウスとキーボードのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/mouseandkeyboard"
  - title: "クリップボードのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/clipboard"
---

人とのやり取りと、手の動きの再現をするグループです。画面を出せない実行（非対話モード）では、ダイアログやマウス、キーのアクションの多くがエラーになります。

## メッセージ ボックス（Message boxes）

押されたボタンは変数に入ります。日本語版のアプリでも、入る値は `OK` や `Yes` のような英語です。

- **メッセージを表示**（Display message）：メッセージを出し、ボタンが押されるのを待ちます。アイコンやボタンの組み合わせ、自動で閉じるまでの秒数を選べます。
- **入力ダイアログを表示**（Display input dialog）：文字を入力してもらいます。1行、複数行、パスワード用から選べます。
- **日付の選択ダイアログを表示**（Display select date dialog）：日付か、開始日と終了日を選んでもらいます。
- **リストから選択ダイアログを表示**（Display select from list dialog）：一覧から選んでもらいます。複数選択もできます。
- **ファイルの選択ダイアログを表示**（Display select file dialog）：ファイルを選んでもらいます。
- **フォルダーの選択ダイアログを表示**（Display select folder dialog）：フォルダーを選んでもらいます。
- **カスタム フォームを表示**（Display custom form）：入力欄や選択肢を自由に並べた画面を出します。専用のデザイナーで作ります。

## マウスとキーボード（Mouse and keyboard）

- **マウスの移動**（Move mouse）：指定した位置にマウスを動かします。
- **マウスを画像に移動**（Move mouse to image）：画面から画像を探し、その上にマウスを動かします。続けてクリックもできます。
- **画面上のテキストにマウスを移動する (OCR)**（Move mouse to text on screen (OCR)）：画面の文字を OCR で探し、その上にマウスを動かします。
- **マウス クリックの送信**（Send mouse click）：左、右、ダブル、中央のクリックや、ボタンの押し下げと離す操作を送ります。
- **マウスの位置を取得します**（Get mouse position）：今のマウスの位置を取得します。
- **マウスを待機する**（Wait for mouse）：マウスの形が砂時計から矢印に戻るなど、指定した形になるまで待ちます。
- **キーの送信**（Send keys）：文字やキーを送ります。`{Enter}` のように波かっこで囲むと特別なキーになります。
- **キーを押す/離す**（Press or release key）：Ctrl、Alt、Shift、Win を押したままにするか、離します。
- **キーの状態を設定**（Set key state）：Caps Lock、Num Lock、Scroll Lock をオンかオフにします。
- **ショートカット キーを待機**（Wait for shortcut key）：決めたショートカットキーが押されるまで待ちます。
- **入力のブロック**（Block Input）：人のマウスとキーボードの操作を止めるか、止めたのを解除します。フローの操作を邪魔されたくないときに使います。管理者としての実行が必要です。
- **キーボード識別子を取得する**（Get keyboard identifier）：今のキーボード配列の番号を取得します。
- **キーボード識別子の設定**（Set keyboard identifier）：キーボード配列を切り替えます。

## クリップボード（Clipboard）

- **クリップボード テキストを取得**（Get clipboard text）：クリップボードの文字を変数に入れます。
- **クリップボード テキストを設定**（Set clipboard Text）：文字をクリップボードに入れます。
- **クリップボードの内容をクリア**（Clear clipboard contents）：クリップボードを空にします。
