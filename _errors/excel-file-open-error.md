---
layout: post
title: "Excel ドキュメントを開くことができませんでした"
date: 2026-12-25 16:13:00 +0900
group: excel
categories: [errors]
summary: "ブックの場所、名前の長さ、パスワード、壊れたファイルなど、ブック側に原因があるときの見方です。"
messages:
  - "Excel ドキュメント … … を開くことができませんでした。"
  - "ファイルに関連したエラー"
  - "System.IO.FileNotFoundException: documentPathSafe"
  - "Open method of Workbooks class failed"
  - "The file name is too long. Rename the file with fewer than 207 characters."
  - "Excel cannot open the file '<Excel_file_name>' because the file format or file extension is not valid."
sources:
  - title: "Excel のアクションのエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors"
---

Excel は動いたものの、指定したブックを開けなかったときのエラーです。まず「ドキュメント パス」に入った値を見ます。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- Excel ドキュメント … … を開くことができませんでした。
- ファイルに関連したエラー

公式ページに載っている英語の文です。

- `System.IO.FileNotFoundException: documentPathSafe`
- `Open method of Workbooks class failed`
- `The file name is too long. Rename the file with fewer than 207 characters.`
- `Excel cannot open the file '<Excel_file_name>' because the file format or file extension is not valid.`

## 考えられる原因と直し方

1. **ブックがない、またはパスが違う。** 変数でパスを組み立てているなら、実行を止めて変数の中身を見ます。フォルダーから拡張子まで全部入っているか、余分な空白がないかを確かめます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors)・アプリの案内〕
2. **パスや名前が長すぎる。** パス全体は 255 文字以下、ファイル名は 207 文字以下にします。`Open method of Workbooks class failed` は、公式ページではパスの長さを確かめるように書かれています。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors)・アプリの案内〕
3. **パスワードが付いている。** 「Excel の起動」の「詳細」にある「読み取り保護パスワード」と「書き込み保護パスワード」に、正しい値を入れます。〔アプリの案内〕
4. **ファイルが壊れている、拡張子と中身が合わない。** そのブックを手で開けるかを試します。Web からダウンロードしたものは、中身が CSV や HTML なのに拡張子だけ `.xls` のことがあります。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors)・補足〕
5. **読む権限がない。** 共有フォルダーのブックなら、フローを動かすユーザーで開けるかを確かめます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors)〕

## 起きにくくする工夫

- 開く前に「ファイルが存在する場合」で確かめておくと、原因がパスかどうかをすぐに切り分けられます。〔補足〕

## 関連するエラー

- [Excel を起動できませんでした]({{ '/errors/excel-launch-failed/' | relative_url }})
- [OneDrive や SharePoint のブックで Excel のエラーが出る]({{ '/errors/excel-onedrive/' | relative_url }})
- [ファイルやフォルダーが見つからない]({{ '/errors/file-not-found/' | relative_url }})

## 関連するレシピ

- [Excel を1行ずつ処理する]({{ '/recipes/excel-loop-rows/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
- [PADのアクション一覧　ファイルとフォルダー]({{ '/features/pad-actions-file-folder/' | relative_url }})
