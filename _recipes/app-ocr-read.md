---
layout: post
title: "画面や画像の文字を OCR で読み取る"
date: 2026-12-25 16:42:00 +0900
group: app
categories: [recipes]
summary: "文字を選べない画面やスキャンした画像から、日本語の文字を取り出します。読む範囲を狭くするのがコツです。"
sources:
  - title: "UI オートメーションのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/uiautomation"
  - title: "OCRのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/ocr"
  - title: "テキストのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
---

文字をコピーできない画面では、OCR（画像から文字を読む機能）を使います。読みまちがいが起こりうるので、ほかの方法がないときに選びます。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. 画面を読むときは、**ウィンドウにフォーカスする** で対象を手前に出します。
2. **OCR を使ってテキストを抽出**：
   {% include shot.html file="features/ocr/03-extract-text-with-ocr.webp" alt="「OCR を使ってテキストを抽出」の設定画面" w="582" h="417" %}
   - 「OCR エンジンの種類」は「Windows OCR エンジン」のままにします。
   - 「OCR エンジンの設定」を開き、言語を「日本語」に変えます。
   - 「OCR ソース」で、読む対象を選びます。画面なら「画面」か「フォアグラウンド ウィンドウ」、画像のファイルなら「ディスク上の画像」です。
   - 画面の一部だけを読むときは、「検索モード」を「特定のサブ領域のみ」に変え、範囲を指定します。
3. 結果は `%OcrText%` に入ります。**テキストを置換する** で、余分な空白を消します。

## 設定のポイント

- **範囲を狭くするほど、まちがいが減ります**。画面全体を読まずに、金額なら金額の欄だけを読みます。
- 小さい文字は、「画像の幅の乗数」と「画像の高さの乗数」を `2` か `3` にすると読みやすくなります。公式の説明では、3より大きくするとまちがいが増えることがあります。
- 文字が出るまで待つだけなら、「テキストが画面に表示されるまで待機 (OCR)」が使えます。

## つまずきやすいところ

- **言語の最初の値は英語です**。変えないと、日本語は読めません。
- **Windows に日本語の言語パックがないと、エラーになります**。日本語の Windows ならふつうは入っています。
- **文字と文字の間に空白が入ることがあります**。3で消してから、比べたり検索したりします。
- **`0` と `O`、`1` と `l` は、とくにまちがえやすい文字です**。番号や金額は、桁数や合計で確かめる手順を入れます。
- **途中で PC の画面をロックすると、画面の文字を読めなくなります**。非アテンド型（無人）の実行では専用の画面が別に作られますが、解像度が変わって読む範囲がずれることがあります。先に無人の実行で試すか、画像のファイルを読む形にします。
- 「OCR エンジン変数」という選択肢は、なくなる予定です。新しいフローでは使いません。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　UI オートメーション]({{ '/features/pad-actions-ui-automation/' | relative_url }})
- [PADのアクション一覧　PDF と OCR]({{ '/features/pad-actions-pdf-ocr/' | relative_url }})
- [PADのアクション一覧　テキストと日時]({{ '/features/pad-actions-text-datetime/' | relative_url }})

## 関連するレシピ

- [余分な空白や改行を取り除く]({{ '/recipes/text-cleanup/' | relative_url }})
- [PDF の請求書から番号と金額を取り出す]({{ '/recipes/pdf-extract-fields/' | relative_url }})
- [ボタンを選べないアプリをキーボードで操作する]({{ '/recipes/app-keyboard/' | relative_url }})

## 関連するエラー

- [OCR の言語がインストールされていない、OCR エンジンを作成できない]({{ '/errors/ocr-language/' | relative_url }})
- [画像が見つかりません、画面でテキストが見つかりません]({{ '/errors/image-text-not-found/' | relative_url }})
