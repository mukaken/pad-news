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
  - title: "Power Automate for desktop 2609 リリースノート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2609"
---

人とのやり取りと、手の動きの再現をするグループです。画面を出せない実行（非対話モード）では、ダイアログやマウス、キーのアクションの多くがエラーになります。

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。押すと大きく表示できます。

## メッセージ ボックス（Message boxes）

押されたボタンは変数に入ります。日本語版のアプリでも、入る値は `OK` や `Yes` のような英語です。

- **メッセージを表示**（Display message）：メッセージを出し、ボタンが押されるのを待ちます。アイコンやボタンの組み合わせ、自動で閉じるまでの秒数を選べます。自動で閉じたときは、「既定のボタン」（初期設定では1つ目のボタン）が押された扱いになります。
  {% include shot.html file="features/message-boxes/01-display-message.webp" alt="「メッセージを表示」の設定画面" w="582" h="633" %}
- **入力ダイアログを表示**（Display input dialog）：文字を入力してもらいます。1行、複数行、パスワード用から選べます。
  {% include shot.html file="features/message-boxes/02-display-input-dialog.webp" alt="「入力ダイアログを表示」の設定画面" w="582" h="476" %}
- **日付の選択ダイアログを表示**（Display select date dialog）：日付か、開始日と終了日を選んでもらいます。
  {% include shot.html file="features/message-boxes/03-display-select-date-dialog.webp" alt="「日付の選択ダイアログを表示」の設定画面" w="582" h="525" %}
- **リストから選択ダイアログを表示**（Display select from list dialog）：一覧から選んでもらいます。複数選択もできます。
  {% include shot.html file="features/message-boxes/04-display-select-from-list-dialog.webp" alt="「リストから選択ダイアログを表示」の設定画面" w="582" h="633" %}
- **ファイルの選択ダイアログを表示**（Display select file dialog）：ファイルを選んでもらいます。
  {% include shot.html file="features/message-boxes/05-display-select-file-dialog.webp" alt="「ファイルの選択ダイアログを表示」の設定画面" w="582" h="525" %}
- **フォルダーの選択ダイアログを表示**（Display select folder dialog）：フォルダーを選んでもらいます。
  {% include shot.html file="features/message-boxes/06-display-select-folder-dialog.webp" alt="「フォルダーの選択ダイアログを表示」の設定画面" w="582" h="393" %}
- **カスタム フォームを表示**（Display custom form）：入力欄や選択肢を自由に並べた画面を出します。専用のデザイナーで作ります。変数には、押されたボタンの文字ではなく、デザイナーで決めたボタンの ID が入ります。
  {% include shot.html file="features/message-boxes/07-display-custom-form.webp" alt="「カスタム フォームを表示」の設定画面" w="582" h="393" %}

## マウスとキーボード（Mouse and keyboard）

「マウス クリックの送信」と「キーの送信」を管理者として動いているアプリに使うときは、Power Automate も管理者として起動します。

- **マウスの移動**（Move mouse）：指定した位置にマウスを動かします。
  {% include shot.html file="features/mouse-and-keyboard/03-move-mouse.webp" alt="「マウスの移動」の設定画面" w="582" h="437" %}
- **マウスを画像に移動**（Move mouse to image）：画面から画像を探し、その上にマウスを動かします。続けてクリックもできます。
  {% include shot.html file="features/mouse-and-keyboard/04-move-mouse-to-image.webp" alt="「マウスを画像に移動」の設定画面" w="582" h="572" %}
- **画面上のテキストにマウスを移動する (OCR)**（Move mouse to text on screen (OCR)）：画面の文字を OCR で探し、その上にマウスを動かします。続けてクリックもできます。
  {% include shot.html file="features/mouse-and-keyboard/05-move-mouse-to-text-on-screen-ocr.webp" alt="「画面上のテキストにマウスを移動する (OCR)」の設定画面" w="582" h="661" %}
- **マウス クリックの送信**（Send mouse click）：左、右、ダブル、中央のクリックや、ボタンの押し下げと離す操作を送ります。
  {% include shot.html file="features/mouse-and-keyboard/06-send-mouse-click.webp" alt="「マウス クリックの送信」の設定画面" w="582" h="393" %}
- **マウスの位置を取得します**（Get mouse position）：今のマウスの位置を取得します。
  {% include shot.html file="features/mouse-and-keyboard/02-get-mouse-position.webp" alt="「マウスの位置を取得します」の設定画面" w="582" h="393" %}
- **マウスを待機する**（Wait for mouse）：マウスの形が砂時計から矢印に戻るなど、指定した形になるまで待ちます。
  {% include shot.html file="features/mouse-and-keyboard/10-wait-for-mouse.webp" alt="「マウスを待機する」の設定画面" w="582" h="393" %}
- **キーの送信**（Send keys）：文字やキーを送ります。`{Enter}` のように波かっこで囲むと特別なキーになります。
  {% include shot.html file="features/mouse-and-keyboard/07-send-keys.webp" alt="「キーの送信」の設定画面" w="582" h="503" %}
- **キーを押す/離す**（Press or release key）：Ctrl、Alt、Shift、Win を押したままにするか、離します。
  {% include shot.html file="features/mouse-and-keyboard/08-press-release-key.webp" alt="「キーを押す/離す」の設定画面" w="582" h="440" %}
- **キーの状態を設定**（Set key state）：Caps Lock、Num Lock、Scroll Lock をオンかオフにします。
  {% include shot.html file="features/mouse-and-keyboard/09-set-key-state.webp" alt="「キーの状態を設定」の設定画面" w="582" h="393" %}
- **ショートカット キーを待機**（Wait for shortcut key）：決めたショートカットキーが押されるまで待ちます。
  {% include shot.html file="features/mouse-and-keyboard/12-wait-for-shortcut-key.webp" alt="「ショートカット キーを待機」の設定画面" w="582" h="393" %}
- **入力のブロック**（Block Input）：人のマウスとキーボードの操作を止めるか、止めたのを解除します。フローの操作を邪魔されたくないときに使います。管理者としての実行が必要です。
  {% include shot.html file="features/mouse-and-keyboard/01-block-input.webp" alt="「入力のブロック」の設定画面" w="582" h="393" %}
- **キーボード識別子を取得する**（Get keyboard identifier）：今のキーボード配列の番号を取得します。
  {% include shot.html file="features/mouse-and-keyboard/11-get-keyboard-identifier.webp" alt="「キーボード識別子を取得する」の設定画面" w="582" h="393" %}
- **キーボード識別子の設定**（Set keyboard identifier）：キーボード配列を切り替えます。2609 で追加されました。
  {% include shot.html file="features/mouse-and-keyboard/13-set-keyboard-layout.webp" alt="「キーボード識別子の設定」の設定画面" w="582" h="393" %}

## クリップボード（Clipboard）

- **クリップボード テキストを取得**（Get clipboard text）：クリップボードの文字を変数に入れます。
  {% include shot.html file="features/clipboard/01-get-clipboard-text.webp" alt="「クリップボード テキストを取得」の設定画面" w="582" h="393" %}
- **クリップボード テキストを設定**（Set clipboard Text）：文字をクリップボードに入れます。
  {% include shot.html file="features/clipboard/02-set-clipboard-text.webp" alt="「クリップボード テキストを設定」の設定画面" w="582" h="393" %}
- **クリップボードの内容をクリア**（Clear clipboard contents）：クリップボードを空にします。
  {% include shot.html file="features/clipboard/03-clear-clipboard-contents.webp" alt="「クリップボードの内容をクリア」の設定画面" w="582" h="231" %}
