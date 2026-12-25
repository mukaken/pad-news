---
layout: post
title: "Excel インスタンスが初期化されていません"
date: 2026-12-25 16:17:00 +0900
group: excel
categories: [errors]
summary: "変数 %ExcelInstance% が、もう使えない Excel を指しているとき。閉じる順番と、If の中の起動を見直します。"
messages:
  - "Excel インスタンスが初期化されていません。適切な Excel インスタンスが指定されていることと、Excel インスタンスが閉じられた後ではなく、Excel の起動/実行中の Excel に添付アクションの後に使用されていることを、もう一度確認してください。"
  - "The RPC server is unavailable. (Exception from HRESULT: 0x800706BA)"
  - "The object invoked has disconnected from its clients. (Exception from HRESULT: 0x80010108 (RPC_E_DISCONNECTED))"
sources:
  - title: "Excel のアクションのエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors"
---

Excel のアクションは、「Excel の起動」などが作る `%ExcelInstance%` を通してブックを操作します。その相手の Excel が、まだないか、もういないときに出るエラーです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。

- Excel インスタンスが初期化されていません。適切な Excel インスタンスが指定されていることと、Excel インスタンスが閉じられた後ではなく、Excel の起動/実行中の Excel に添付アクションの後に使用されていることを、もう一度確認してください。

公式ページに載っている英語の文です。

- `The RPC server is unavailable. (Exception from HRESULT: 0x800706BA)`
- `The object invoked has disconnected from its clients. (Exception from HRESULT: 0x80010108 (RPC_E_DISCONNECTED))`

## 考えられる原因と直し方

1. **閉じたあとに使っている。** 「Excel を閉じる」より後ろに、Excel のアクションが残っていないかを見ます。ループの中で閉じているのに、起動がループの外にある形もよくある例です。〔アプリの案内・補足〕
2. **起動していない道を通った。** 「Excel の起動」が If やエラー処理の中にあると、条件によっては飛ばされます。必ず通る場所へ移します。〔アプリの案内・補足〕
3. **ほかのインスタンスを指定している。** 2つ以上のブックを開くと、`%ExcelInstance2%` のような別の変数ができます。それぞれのアクションの「Excel インスタンス」が、操作したいブックのものかを確かめます。〔アプリの案内〕
4. **実行中に、人が Excel を閉じた。** `0x80010108` のときは、すべての Excel のアクションが終わるまで、ブックを開いたままにします。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors)〕
5. **先に動いていた Excel が終わった。** `0x800706BA` のときは、「Excel の起動」の「新しい Excel プロセスの配下に入れ子にする」をオンにします。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors)〕

## 関連するエラー

- [Excel を起動できませんでした]({{ '/errors/excel-launch-failed/' | relative_url }})
- [変数が存在しません、初期化されていません]({{ '/errors/variable-not-found/' | relative_url }})
- [Excel の読み書きに失敗する]({{ '/errors/excel-busy/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})
