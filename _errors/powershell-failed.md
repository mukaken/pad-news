---
layout: post
title: "PowerShell スクリプトを実行できませんでした"
date: 2026-12-25 16:59:00 +0900
group: script
categories: [errors]
summary: "powershell.exe が見つからない、時間切れ、実行の決まり。スクリプトの中のエラーは %ScriptError% で見ます。"
messages:
  - "PowerShell スクリプトを実行できませんでした。"
  - "スクリプトが指定した時間内に完了しませんでした"
  - "PowerShell スクリプトの署名を検証できませんでした。"
  - "Failed to run PowerShell script. ---> System.ComponentModel.Win32Exception: The system cannot find the file specified"
sources:
  - title: "PowerShell スクリプトを実行できない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/failed-to-run-powershell-script-error"
  - title: "スクリプトのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/scripting"
  - title: "変数の操作と % の書き方（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation"
---

「PowerShell スクリプトの実行」が止まったときの記事です。スクリプトの中で起きたエラーは、アクションのエラーにならないことがあります。いつも `%ScriptError%` も見ます。この変数は最初はオフなので、アクションの「生成された変数」でオンにしてから使います。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。

- PowerShell スクリプトを実行できませんでした。
- スクリプトが指定した時間内に完了しませんでした
- PowerShell スクリプトの署名を検証できませんでした。

公式ページに載っている英語の文です。

- `Failed to run PowerShell script. ---> System.ComponentModel.Win32Exception: The system cannot find the file specified`

## 考えられる原因と直し方

1. **`powershell.exe` が見つからない。** 環境変数 `Path` に、PowerShell の場所が入っていないと起きます。Windows の更新のあとに出ることもあります。コマンド プロンプトで `powershell.exe` と打って動かなければ、これが原因です。ふつうは `C:\WINDOWS\System32\WindowsPowerShell\v1.0\` を `Path` に足します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/failed-to-run-powershell-script-error)〕
2. **時間切れになった。** 「タイムアウト後に失敗します」をオンにしているときに出ます。「タイムアウト」（最初の値は 10 秒）を延ばすか、オフにします。オフだと、終わるまで待ち続けます。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/scripting)〕
3. **スクリプトの中の `%` を、変数と間違えられている。** `ForEach-Object` を短く書いた `%` などは、`%%` と2つ重ねるか、元の名前で書きます。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation)・補足〕
4. **変数の値に、`'` や `"` が入っている。** 値を埋め込んだあとのスクリプトを、いったんテキスト ファイルに書き出して見ます。〔補足〕
5. **署名の確認で止まった。** 会社の決まりで、署名のあるスクリプトだけを許していることがあります。管理者に確かめます。〔アプリの案内・補足〕

## 関連するエラー

- [VBScript を実行できない]({{ '/errors/vbscript-failed/' | relative_url }})
- [Python スクリプトを実行できませんでした]({{ '/errors/python-failed/' | relative_url }})
- [アプリケーションを実行できない、ファイルを開けない]({{ '/errors/run-application-failed/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　スクリプト]({{ '/features/pad-actions-scripting/' | relative_url }})
