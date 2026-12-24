---
layout: post
title: "PADのアクション一覧　PDF と OCR"
date: 2026-12-24 11:53:00 +0900
group: actions
categories: [features]
summary: "PDF から文字、表、画像を取り出す、ページを分ける、まとめるアクションと、画面や画像の文字を読むアクションの計8個です。"
sources:
  - title: "PDFのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/pdf"
  - title: "OCRのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/ocr"
---

## PDF

パスワード付きの PDF にも対応しています。

- **PDF からテキストを抽出**（Extract text from PDF）：全ページ、1ページ、範囲を指定して文字を取り出します。表のような配置に合わせて読み取る設定もあります。
- **PDF からテーブルを抽出する**（Extract tables from PDF）：表を見つけて取り出します。ページをまたぐ表を1つにまとめられます。OCR は使わないので、スキャンした画像の PDF からは取り出せません。
- **PDF から画像を抽出**（Extract images from PDF）：画像を PNG で保存します。
- **新しい PDF ファイルへの PDF ファイル ページの抽出**（Extract PDF file pages to new PDF file）：`1,3,17-24` のように選んだページだけで、新しい PDF を作ります。
- **PDF ファイルを統合**（Merge PDF files）：複数の PDF を1つにまとめます。元の PDF のしおりは残りません。保存先に元のファイルを指定すると、元のファイルが消えることがあるので避けてください。

## OCR

文字の読み取りはすべて PC の中で行われ、クラウドにはつながりません。

- **OCR を使ってテキストを抽出**（Extract text with OCR）：画面、手前のウィンドウ、画像ファイルから文字を読み取ります。範囲を絞ることもできます。
- **テキストが画面に表示される場合 (OCR)**（If text on screen (OCR)）：画面に指定した文字があるかどうかで処理を分けます。
- **テキストが画面に表示されるまで待機 (OCR)**（Wait for text on screen (OCR)）：指定した文字が画面に現れるか消えるまで待ちます。

エンジンは2種類から選びます。

- **Windows OCR**：既定のエンジンです。読みたい言語の Windows の言語パックが必要です。
- **Tesseract**：英語、ドイツ語、スペイン語、フランス語、イタリア語が最初から入っています。日本語など別の言語は、言語データのファイルを用意して指定します。AVX2 に対応した CPU が必要です。
