---
layout: post
title: "OCR の言語がインストールされていない、OCR エンジンを作成できない"
date: 2026-12-25 16:56:00 +0900
group: office
categories: [errors]
summary: "Windows OCR は、使う言語のパックが Windows に入っている必要があります。画像の大きさの制限もあります。"
messages:
  - "言語 '…' は Windows にインストールされていないため、コンピューターに言語パックを追加してください。現在インストールされている言語は … であり、これは Windows OCR で使用できます"
  - "OCR エンジンを作成できません"
  - "OCR を使ってテキストを抽出できません"
  - "Windows OCR を使用する場合、画像の最大サイズは … ピクセルです"
sources:
  - title: "OCR のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/ocr"
---

画像の文字を読む「OCR」のアクションで出るエラーです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- 言語 '…' は Windows にインストールされていないため、コンピューターに言語パックを追加してください。現在インストールされている言語は … であり、これは Windows OCR で使用できます
- OCR エンジンを作成できません
- OCR を使ってテキストを抽出できません
- Windows OCR を使用する場合、画像の最大サイズは … ピクセルです

## 考えられる原因と直し方

1. **読みたい言語が、Windows に入っていない。** Windows の［設定］→［時刻と言語］→［言語と地域］で、日本語などの言語を追加します。オプションの機能に、光学式文字認識（OCR）が入っているかも見ます。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/ocr)・アプリの案内・補足〕
2. **サーバーや無人実行のパソコンだけで出る。** 作ったパソコンと、入っている言語が違います。動かすパソコンにも同じ言語を入れます。〔補足〕
3. **画像が大きすぎる。** 画像を縮めるか、読みたい範囲だけを切り取ります。〔アプリの案内〕
4. **Tesseract のデータがない。** 「他の言語を使う」をオンにしたときは、「言語データ パス」のフォルダーに、その言語のデータ（日本語なら `jpn.traineddata`）が要ります。「言語の省略形」には `jpn` のように入れます。Tesseract を使うには、AVX2 に対応した CPU も必要です。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/ocr)・補足〕

## 関連するエラー

- [画像が見つかりません、画面でテキストが見つかりません]({{ '/errors/image-text-not-found/' | relative_url }})
- [PDF からテキストやテーブルを抽出できない]({{ '/errors/pdf-extract-failed/' | relative_url }})
- [非インタラクティブ モードで…できません]({{ '/errors/non-interactive/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　PDF と OCR]({{ '/features/pad-actions-pdf-ocr/' | relative_url }})
