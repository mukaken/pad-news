---
layout: post
title: "Excel を起動できませんでした"
date: 2026-12-25 16:12:00 +0900
group: excel
categories: [errors]
summary: "「Excel の起動」で Excel そのものが立ち上がらないとき。Office の状態、前の Excel の残り、起動の設定を順に見ます。"
messages:
  - "Excel を起動できませんでした。"
  - "Excel の起動エラー"
  - "ワークブックの取得エラー"
  - "アクティブなワークブックの取得エラー"
  - "Retrieving the COM class factory for component with CLSID {ID} failed due to the following error: 80040154 Class not registered"
  - "Could not load file or assembly 'Microsoft.Office.Interop.Excel' or one of its dependencies."
  - "Out of memory"
sources:
  - title: "Excel のアクションのエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors"
  - title: "残った Excel と Outlook のプロセス、新しい Outlook（Qiita・spc_nmurata さん、2024年8月）"
    url: "https://qiita.com/spc_nmurata/items/a0d7d35d2bf0ba007082"
---

ブックを開く前の段階で、Excel を動かせなかったときのエラーです。ブックの場所や名前より先に、Excel 自体と起動の設定を調べます。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。

- Excel を起動できませんでした。
- Excel の起動エラー
- ワークブックの取得エラー
- アクティブなワークブックの取得エラー

公式ページに載っている英語の文です。

- `Retrieving the COM class factory for component with CLSID {ID} failed due to the following error: 80040154 Class not registered`
- `Could not load file or assembly 'Microsoft.Office.Interop.Excel' or one of its dependencies.`
- `Out of memory`

## 考えられる原因と直し方

1. **Excel が入っていない、ライセンス認証が済んでいない。** フローを動かすパソコンで Excel を手で開き、サインインや認証の画面が出ないか確かめます。`80040154` や `Microsoft.Office.Interop.Excel` を含む文なら、Excel 2013 以降が入っているかを見ます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors)・アプリの案内〕
2. **Office が壊れている。** Windows の設定にあるアプリの一覧から、Office の修復を試します。「アクティブなワークブックの取得エラー」では、アプリもこの方法を案内しています。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors)・アプリの案内〕
3. **先に動いていた Excel が、途中で終わった。** 「ワークブックの取得エラー」のときは、「Excel の起動」の「詳細」にある「新しい Excel プロセスの配下に入れ子にする」をオンにします。〔アプリの案内〕
4. **前の実行の Excel が残っている。** タスク マネージャーで `EXCEL.EXE` が残っていないかを見ます。残っていれば、保存していないブックがないことを確かめてから終了します。〔[投稿](https://qiita.com/spc_nmurata/items/a0d7d35d2bf0ba007082)〕
5. **メモリが足りない。** `Out of memory` が出たら、使っていない Excel やほかのアプリを閉じてから、もう一度動かします。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/office-automation/excel/troubleshoot-excel-errors)〕

## 起きにくくする工夫

- フローの最後に、必ず「Excel を閉じる」を通るようにします。途中でエラーになったときも通るように、エラー処理の中にも置いておくと、Excel が残りにくくなります。〔補足〕

## 関連するエラー

- [Excel ドキュメントを開くことができませんでした]({{ '/errors/excel-file-open-error/' | relative_url }})
- [OneDrive や SharePoint のブックで Excel のエラーが出る]({{ '/errors/excel-onedrive/' | relative_url }})
- [アプリケーションを実行できない、ファイルを開けない]({{ '/errors/run-application-failed/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
