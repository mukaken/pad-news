---
layout: post
title: "OneDrive や SharePoint のブックで Excel のエラーが出る"
date: 2026-12-25 16:15:00 +0900
group: excel
categories: [errors]
summary: "0x800 で始まる番号のエラーが、同期フォルダーのブックでだけ出るとき。手元にコピーする方法と、添付する方法があります。"
messages:
  - "System.Runtime.InteropServices.COMException: Exception from HRESULT: 0x800xxxxx"
sources:
  - title: "Excel のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Excel のアクションのエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors"
---

OneDrive や SharePoint と同期しているフォルダーのブックを「Excel の起動」で開くと、`0x800` で始まる番号のエラーになることがあります。`xxxxx` の部分には、そのときの番号が入ります。ファイルはあるのに「見つからない」という意味のエラー（file not found）が出ることもあります。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel)〕

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

公式ページに載っている英語の文です。

- `System.Runtime.InteropServices.COMException: Exception from HRESULT: 0x800xxxxx`

## 考えられる原因と直し方

1. **同期フォルダーのブックを直接開いている。** 公式ページは、同期しているブックが Excel のアクションの動きを妨げることがあると説明し、次の2つの方法を挙げています。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel)〕
   - ブックを同期していないフォルダーにコピーし、そちらを開いて処理します。終わったら、できたブックで元のブックを置き換えます。
   - 「アプリケーションの実行」でブックを開き、「実行中の Excel に添付」でつなぎます。開き終わるまで待つ設定を忘れないようにします。
2. **Excel が正しく入っていない。** 同期していないブックでも同じエラーになるなら、Office の修復や入れ直しを考えます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors)〕
3. **PAD が正しく入っていない。** Excel に問題がなければ、PAD を入れ直します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors)〕

## 切り分けのしかた

同じブックをデスクトップなど同期していない場所にコピーし、パスだけを変えて動かします。これで動けば、原因は1です。動かなければ、2と3を調べます。〔補足〕

## 関連するエラー

- [Excel を起動できませんでした]({{ '/errors/excel-launch-failed/' | relative_url }})
- [Excel ドキュメントを開くことができませんでした]({{ '/errors/excel-file-open-error/' | relative_url }})
- [Excel ドキュメントが見つからない、添付できない]({{ '/errors/excel-attach-not-found/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
- [PADのアクション一覧　ファイルとフォルダー]({{ '/features/pad-actions-file-folder/' | relative_url }})
