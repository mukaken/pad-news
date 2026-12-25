---
layout: post
title: "Excel の読み書きに失敗する"
date: 2026-12-25 16:18:00 +0900
group: excel
categories: [errors]
summary: "セルの編集中や確認の画面、保護されたシート、範囲外の行と列。読み書きのエラーは、この3つに分けて調べます。"
messages:
  - "セルの値を読み取れませんでした。"
  - "Excel に書き込めませんでした。"
  - "列番号は 0 より大きく、16385 より小さくしてください。"
  - "行インデックスには 0 より大きい整数を指定してください。"
  - "セルを貼り付けることができませんでした。"
  - "Call was rejected by callee. (Exception from HRESULT: 0x80010001 (RPC_E_CALL_REJECTED))"
  - "Exception from HRESULT: 0x800A03EC"
  - "The cell or chart you're trying to change is on a protected sheet."
sources:
  - title: "Excel のアクションのエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors"
---

ブックは開けているのに、セルの読み書きで止まるときの記事です。「Excel が手を離せない」「シートが保護されている」「行や列の指定がおかしい」の3つに分けて調べます。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。

- セルの値を読み取れませんでした。
- Excel に書き込めませんでした。
- 列番号は 0 より大きく、16385 より小さくしてください。
- 行インデックスには 0 より大きい整数を指定してください。
- セルを貼り付けることができませんでした。

公式ページに載っている英語の文です。

- `Call was rejected by callee. (Exception from HRESULT: 0x80010001 (RPC_E_CALL_REJECTED))`
- `Exception from HRESULT: 0x800A03EC`
- `The cell or chart you're trying to change is on a protected sheet.`

## 考えられる原因と直し方

1. **セルが編集中、または確認の画面が出ている。** `0x80010001` は、このときの代表的なエラーです。Excel の画面を見て、セルにカーソルが点滅していないか、裏に確認の画面がないかを確かめます。フローの実行中は Excel を触らないようにします。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors)・アプリの案内〕
2. **シートが保護されている。** 書き込みや貼り付けの前に、保護を外せるかを確認します。ほかの人が作った帳票なら、作った人に相談します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors)・アプリの案内・補足〕
3. **行や列の番号が範囲の外。** 列は 1 から 16384（A から XFD）、行は 1 から 1048576 です。`0x800A03EC` のときも、まずここを見ます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors)・アプリの案内〕
   - 行の番号を計算しているなら、0 になっていないかを見ます。PAD のリストや表は 0 から数えますが、Excel の行と列は 1 から数えます。〔補足〕
4. **読み込みが終わっていない。** 大きなブックや、外部のデータを読みにいくブックは、開いたあともしばらく動いています。少し待つか、エラー処理で数回やり直します。〔アプリの案内・補足〕
5. **貼り付けるものがない。** 「Excel ワークシートにセルを貼り付け」では、クリップボードが空でないか、結合したセルが貼り付け先に収まるかを確かめます。〔アプリの案内〕

## 起きにくくする工夫

- セルを1つずつ書かず、表の変数にまとめてから1回で書き込むと、ぶつかる機会が減ります。〔補足〕

## 関連するエラー

- [Excel ドキュメントが見つからない、添付できない]({{ '/errors/excel-attach-not-found/' | relative_url }})
- [Excel インスタンスが初期化されていません]({{ '/errors/excel-instance-lost/' | relative_url }})
- [インデックスは範囲外です]({{ '/errors/index-out-of-range/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
