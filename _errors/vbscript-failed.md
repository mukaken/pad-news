---
layout: post
title: "VBScript を実行できない"
date: 2026-12-25 17:00:00 +0900
group: script
categories: [errors]
summary: "VBScript は、Windows から取り除かれていく予定の機能です。今すぐ動かす方法と、置き換えの考え方です。"
messages:
  - "スクリプトが指定した時間内に完了しませんでした"
  - "VBScript は Windows から削除されています。コンピューターに VBScript 機能がオンデマンドでインストールされていることを確認してください。"
sources:
  - title: "VBScript の廃止について（Windows IT Pro Blog・英語）"
    url: "https://techcommunity.microsoft.com/blog/windows-itpro-blog/vbscript-deprecation-frequently-asked-questions/4581478"
---

「VBScript の実行」のエラーです。2つ目の文が出たら、スクリプトの書き方ではなく、Windows の側の問題です。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。

- スクリプトが指定した時間内に完了しませんでした
- VBScript は Windows から削除されています。コンピューターに VBScript 機能がオンデマンドでインストールされていることを確認してください。

## 考えられる原因と直し方

1. **Windows に VBScript が入っていない。** VBScript は廃止が決まっていて、新しい Windows では追加の機能（オンデマンド機能）の扱いです。Windows の［設定］→［システム］→［オプション機能］で VBSCRIPT を追加します。会社のパソコンでは管理者に頼みます。〔[公式](https://techcommunity.microsoft.com/blog/windows-itpro-blog/vbscript-deprecation-frequently-asked-questions/4581478)・アプリの案内〕
2. **置き換える。** 追加しても、いずれ使えなくなります。Excel や Word の操作なら PAD のアクションに、そのほかは PowerShell に置き換えます。新しく作るフローでは使わないようにします。〔[公式](https://techcommunity.microsoft.com/blog/windows-itpro-blog/vbscript-deprecation-frequently-asked-questions/4581478)・補足〕
3. **時間切れになった。** メッセージ ボックス（`MsgBox`）を出していると、閉じるまで終わりません。「タイムアウト後に失敗します」がオフなら、エラーも出ずに待ち続けます。`WScript.Echo` で文字を返す形に変えます。〔補足〕
4. **結果が空になる。** スクリプトの中のエラーは `%ScriptError%` に入ります。この変数は最初はオフなので、アクションの「生成された変数」でオンにしてから使います。〔アプリの案内・補足〕

## 関連するエラー

- [PowerShell スクリプトを実行できませんでした]({{ '/errors/powershell-failed/' | relative_url }})
- [マクロを実行できませんでした]({{ '/errors/excel-macro-failed/' | relative_url }})
- [Python スクリプトを実行できませんでした]({{ '/errors/python-failed/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　スクリプト]({{ '/features/pad-actions-scripting/' | relative_url }})
