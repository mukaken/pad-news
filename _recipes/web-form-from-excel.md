---
layout: post
title: "Excel の一覧を Web の入力フォームに1件ずつ入れる"
date: 2026-12-25 16:26:00 +0900
group: web
categories: [recipes]
summary: "Excel を1行ずつ取り出し、入力欄、一覧、チェックボックスに入れて登録します。結果は Excel に書き戻します。"
sources:
  - title: "Excelのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "ブラウザー自動化のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/webautomation"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "Web ページの自動化（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/automation-web"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

同じ画面に何十件も手で入力する作業を置き換えます。1件だけの流れを先に作り、うまくいってからループで囲むと作りやすくなります。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **Excel の起動** と **Excel ワークシートから読み取る** で、見出しありで一覧を読み取ります。「詳細」の「セルの内容を取得する形式」は「プレーン テキスト」にします。
2. **新しい Microsoft Edge を起動**：「初期 URL」に入力画面のアドレスを入れます。
   {% include shot.html file="features/browser-automation/06-launch-new-microsoft-edge.webp" alt="「新しい Microsoft Edge を起動」の設定画面" w="582" h="471" %}
3. **For each**：`%ExcelData%` を1行ずつ処理します。
   1. **Web ページのコンテンツを待機**：最初の入力欄が出るまで待ちます。
      {% include shot.html file="features/browser-automation/02-wait-for-web-page-content.webp" alt="「Web ページのコンテンツを待機」の設定画面" w="582" h="442" %}
   2. **Web ページ内のテキスト フィールドに入力する**：「UI 要素」に入力欄、「テキスト」に `%CurrentItem['氏名']%` を入れます。入力欄の数だけ置きます。
      {% include shot.html file="features/browser-automation-web-form-filling/02-populate-text-field-on-web-page.webp" alt="「Web ページ内のテキスト フィールドに入力する」の設定画面" w="582" h="481" %}
   3. **Web ページでドロップ ダウン リストの値を設定します**：「操作」を「名前を使ってオプションを選択します」に変え、「オプション名」に `%CurrentItem['部署']%` を入れます。
      {% include shot.html file="features/browser-automation-web-form-filling/05-set-drop-down-list-value-on-web-page.webp" alt="「Web ページでドロップ ダウン リストの値を設定します」の設定画面" w="582" h="393" %}
   4. **Web ページのチェック ボックスの状態を設定します**：必要なときだけ、If と組み合わせます。
   5. **Web ページのボタンを押します**：登録のボタンを押します。
   6. **Web ページのコンテンツを待機**：「登録しました」などの文字が出るまで待ちます。
   7. **Excel ワークシートに書き込む**：その行の結果の列に `済` を書きます。行番号の数え方は「処理の結果を Excel の同じ行に書き戻す」にあります。
   8. **Web ページに移動**：入力画面のアドレスに戻ります。
4. **Excel を閉じる**：「ドキュメントを保存」に変えて閉じます。**Web ブラウザーを閉じる** も置きます。

## 設定のポイント

- 3-7 のすぐあとに **Excel の保存** を置き、`済` の行を飛ばすようにしておくと、途中で止まっても続きから始められます。保存しないと `済` が残らず、同じ内容をもう一度登録してしまいます。
- はじめは登録のボタンを押すアクションを無効にして、入力が正しいかだけを見ます。次に、1件だけの一覧で最後まで動かします。

## つまずきやすいところ

- **「操作」の既定は「すべてのオプションをクリア」です**。変えないと、選択が外れるだけです。
- **入力したのに登録されない画面では、入力の方法を変えます**。「詳細」の「物理的にキー入力を行ってテキストを入力する」をオンにすると、実際に打ったときと同じ動きになります。その間、ブラウザーが手前に出ます。
- **登録のボタンのアクションには、自動の再試行を付けません**。登録は終わっているのに画面だけが遅れていると、同じ内容が2回登録されます。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
- [PADのアクション一覧　ブラウザーと HTTP]({{ '/features/pad-actions-browser-http/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})

## 関連するレシピ

- [処理の結果を Excel の同じ行に書き戻す]({{ '/recipes/excel-write-status/' | relative_url }})
- [Web ページの表示を待ってから操作する]({{ '/recipes/web-wait-load/' | relative_url }})
- [1件失敗しても、残りの処理を続ける]({{ '/recipes/flow-skip-error/' | relative_url }})

## 関連するエラー

- [ドロップダウンを選べない、Web のデータを抽出できない]({{ '/errors/web-dropdown-extract/' | relative_url }})
- [セレクターを含む要素が見つかりません]({{ '/errors/web-element-not-found/' | relative_url }})
- [Web ページのリンクやボタンを押せない]({{ '/errors/web-click-failed/' | relative_url }})
