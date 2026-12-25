---
layout: post
title: "Excel を保存できない、読み取り専用と言われる"
date: 2026-12-25 16:14:00 +0900
group: excel
categories: [errors]
summary: "ほかの人やほかの Excel が開いている、名前に使えない文字がある、保存先がないなど、保存で止まる原因をまとめます。"
messages:
  - "Excel ドキュメント '…' を保存できませんでした。"
  - "'…' を保存できません。このファイルは読み取り専用です。"
  - "Excel インスタンスを閉じることができませんでした。"
  - "The process cannot access the file 'C:\\YourPath\\YourFile.xlsx' because it is being used by another process."
  - "Access to the path 'C:\\YourPath\\YourFile.xlsx' is denied."
sources:
  - title: "Excel のアクションのエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors"
---

開いて読むところまでは動くのに、保存や上書きで止まるときの記事です。「誰かが開いている」場合と「保存先や名前に問題がある」場合に分けて考えます。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- Excel ドキュメント '…' を保存できませんでした。
- '…' を保存できません。このファイルは読み取り専用です。
- Excel インスタンスを閉じることができませんでした。

公式ページに載っている英語の文です。

- `The process cannot access the file 'C:\YourPath\YourFile.xlsx' because it is being used by another process.`
- `Access to the path 'C:\YourPath\YourFile.xlsx' is denied.`

## 考えられる原因と直し方

1. **同じブックが、別の場所で開かれている。** ほかの人、ほかのフロー、前の実行で残った Excel が開いていないかを見ます。残った Excel を終了し、PAD も起動し直します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors)〕
2. **読み取り専用で開いている。** 「Excel の起動」の「読み取り専用として開く」がオンになっていないか、ファイルのプロパティの「読み取り専用」にチェックがないかを見ます。〔アプリの案内・補足〕
3. **保存先のフォルダーがない、書き込めない。** フォルダーがあるか、フローを動かすユーザーに書き込む権限があるかを確かめます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors)・アプリの案内〕
4. **名前に使えない文字がある、長すぎる。** `: \ / < > ? [ ] | " *` は使えません。フォルダーのパスと名前を合わせて 218 文字以下にします。日付を名前に入れるときは、`2026/12/25` の `/` に注意します。〔アプリの案内・補足〕
5. **同じ名前のブックを、もう開いている。** 開いている別のブックやアドインと同じ名前では保存できません。〔アプリの案内〕

## 起きにくくする工夫

- 共有フォルダーのブックは、いったん自分のパソコンにコピーしてから処理し、最後に戻す形にすると、ほかの人とぶつかりにくくなります。〔補足〕

## 関連するエラー

- [Excel を起動できませんでした]({{ '/errors/excel-launch-failed/' | relative_url }})
- [OneDrive や SharePoint のブックで Excel のエラーが出る]({{ '/errors/excel-onedrive/' | relative_url }})
- [ファイルの移動、コピー、削除ができない]({{ '/errors/file-operation-failed/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
