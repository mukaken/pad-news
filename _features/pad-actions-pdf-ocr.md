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

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。押すと大きく表示できます。

「試した設定」と「結果」は、2026年12月25日に、バージョン 2612（11.2612.152.0）で実際に動かした記録です。主な設定だけを書いています。書いてある設定で動いたことを示すもので、ほかの選択肢は、ほとんど試していません。値は試験用で、文字の値には、ファイルから変数に読み込んで渡したものもあります。この記録がないアクションは、確認が済んでいないだけで、動かないという意味ではありません。

## PDF

パスワード付きの PDF にも対応しています。

- **PDF からテキストを抽出**（Extract text from PDF）：全ページ、1ページ、範囲を指定して文字を取り出します。表のような配置に合わせて読み取る設定もあります。
  <span class="tested"><b>試した設定：</b>1ページの PDF、すべてのページ（既定）</span>
  <span class="tested"><b>結果：</b>`PAD test a` で始まるテキストが返った。</span>
  {% include shot.html file="features/pdf/01-extract-text-from-pdf.webp" alt="「PDF からテキストを抽出」の設定画面" w="582" h="394" %}
- **PDF からテーブルを抽出する**（Extract tables from PDF）：表を見つけて取り出します。ページをまたぐ表を1つにまとめられます。OCR は使わないので、スキャンした画像の PDF からは取り出せません。表ではないデータが結果に混ざることもあります。
  <span class="tested"><b>試した設定：</b>2列3行の表が1つある PDF、すべてのページ（既定）</span>
  <span class="tested"><b>結果：</b>表が1つ入ったリストが返った。</span>
  {% include shot.html file="features/pdf/02-extract-tables-from-pdf.webp" alt="「PDF からテーブルを抽出する」の設定画面" w="582" h="394" %}
- **PDF から画像を抽出**（Extract images from PDF）：画像を PNG で保存します。
  <span class="tested"><b>試した設定：</b>画像が1つある PDF、すべてのページ（既定）、画像名 `1`</span>
  <span class="tested"><b>結果：</b>`1_0.png` ができた。名前は「画像名_番号.png」で、番号は 0 から始まる。</span>
  {% include shot.html file="features/pdf/03-extract-images-from-pdf.webp" alt="「PDF から画像を抽出」の設定画面" w="582" h="429" %}
- **新しい PDF ファイルへの PDF ファイル ページの抽出**（Extract PDF file pages to new PDF file）：`1,3,17-24` のように選んだページだけで、新しい PDF を作ります。
  <span class="tested"><b>試した設定：</b>ページ `1`、同じ名前があるときは連番を付ける（既定）</span>
  <span class="tested"><b>結果：</b>同じ名前のファイルがあったので、`b (2).pdf` ができた。</span>
  {% include shot.html file="features/pdf/04-extract-pdf-file-pages-to-new-pdf-file.webp" alt="「新しい PDF ファイルへの PDF ファイル ページの抽出」の設定画面" w="582" h="465" %}
- **PDF ファイルを統合**（Merge PDF files）：複数の PDF を1つにまとめます。元の PDF のしおりは残りません。保存先に元のファイルを指定すると、元のファイルが消えることがあるので避けてください。
  <span class="tested"><b>試した設定：</b>PDF 2つのリスト、同じ名前があるときは連番を付ける（既定）</span>
  <span class="tested"><b>結果：</b>1つにまとめた PDF が、別の名前でできた。「フォルダー内のファイルを取得」で作ったリストも渡せた。</span>
  {% include shot.html file="features/pdf/05-merge-pdf-files.webp" alt="「PDF ファイルを統合」の設定画面" w="582" h="417" %}

## OCR

文字の読み取りはすべて PC の中で行われ、クラウドにはつながりません。

- **OCR を使ってテキストを抽出**（Extract text with OCR）：画面、手前のウィンドウ、画像ファイルから文字を読み取ります。範囲を絞ることもできます。
  <span class="tested"><b>試した設定：</b>Windows OCR エンジン（既定）、「Hello PAD 123」と書いた画像ファイル</span>
  <span class="tested"><b>結果：</b>`Hello PAD 123` が返り、画像の文字と一致した。</span>
  {% include shot.html file="features/ocr/03-extract-text-with-ocr.webp" alt="「OCR を使ってテキストを抽出」の設定画面" w="582" h="417" %}
- **テキストが画面に表示される場合 (OCR)**（If text on screen (OCR)）：画面に指定した文字があるかどうかで処理を分けます。
  <span class="tested"><b>試した設定：</b>存在する（既定）、Windows OCR エンジン（既定）、文字 `1`、画面全体（既定）</span>
  <span class="tested"><b>結果：</b>条件に合い、中のアクションが動いた。見つけた位置（X と Y）も返った。</span>
  {% include shot.html file="features/ocr/02-if-text-on-screen-ocr.webp" alt="「テキストが画面に表示される場合 (OCR)」の設定画面" w="582" h="559" %}
- **テキストが画面に表示されるまで待機 (OCR)**（Wait for text on screen (OCR)）：指定した文字が画面に現れるか消えるまで待ちます。
  <span class="tested"><b>試した設定：</b>表示される（既定）、Windows OCR エンジン（既定）、文字 `1`、画面全体（既定）</span>
  <span class="tested"><b>結果：</b>すでに画面にある文字なので、待たずに次へ進んだ。見つけた位置（X と Y）も返った。</span>
  {% include shot.html file="features/ocr/01-wait-for-text-on-screen-ocr.webp" alt="「テキストが画面に表示されるまで待機 (OCR)」の設定画面" w="582" h="606" %}

エンジンは2種類から選びます。

- **Windows OCR**：既定のエンジンです。読みたい言語の Windows の言語パックが必要です。読む言語は「OCR エンジンの設定」で選びます。公式の説明では既定は英語なので、日本語を読むときは確かめてください。
- **Tesseract**：英語、ドイツ語、スペイン語、フランス語、イタリア語が最初から入っています。日本語など別の言語は、言語データのファイルを用意して指定します。AVX2 に対応した CPU が必要です。

## 関連するレシピ

- [PDF の請求書から番号と金額を取り出す]({{ '/recipes/pdf-extract-fields/' | relative_url }})
- [PDF の中の表を Excel に入れる]({{ '/recipes/pdf-table-to-excel/' | relative_url }})
- [PDF を1つにまとめる・必要なページだけ取り出す]({{ '/recipes/pdf-merge-split/' | relative_url }})
- [画面や画像の文字を OCR で読み取る]({{ '/recipes/app-ocr-read/' | relative_url }})

## 関連するエラー

- [PDF からテキストやテーブルを抽出できない]({{ '/errors/pdf-extract-failed/' | relative_url }})
- [OCR の言語がインストールされていない、OCR エンジンを作成できない]({{ '/errors/ocr-language/' | relative_url }})
- [画像が見つかりません、画面でテキストが見つかりません]({{ '/errors/image-text-not-found/' | relative_url }})
