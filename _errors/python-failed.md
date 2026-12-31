---
layout: post
title: "Python スクリプトを実行できませんでした"
date: 2026-12-25 17:01:00 +0900
group: script
categories: [errors]
summary: "2612 では、パソコンに入れた Python 3.7 以降を選べます。エンジンの選び方と、場所の指定の間違いを確かめます。"
messages:
  - "Python スクリプトを実行できませんでした。"
  - "CPython インストール パスを空にすることはできません。Python インストール ディレクトリ、python.exe、または python DLL への有効なパスを指定してください。"
  - "Python 実行可能ファイルが次の場所に見つかりません: …"
  - "Python インストールではネットワーク パス (UNC) はサポートされていません。Python はローカルにインストールするか (例: C:\\Python312)、マップ済みのネットワーク ドライブ (例: Z:\\Python312) を使用してください。"
  - "エージェントは … 秒以内に起動できませんでした。Python インストールとログを確認してください。"
sources:
  - title: "pandas を読み込めない（Microsoft Q&A の質問・英語）"
    url: "https://learn.microsoft.com/en-us/answers/questions/5379333/python-module-error-in-power-automate-desktop"
  - title: "パソコンに入れた Python を使う機能（Microsoft のリリース計画・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/release-plan/2026wave1/power-automate/run-python-scripts-using-current-python-versions-desktop-flows"
  - title: "変数の操作と % の書き方（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation"
---

「Python スクリプトの実行」のエラーです。2612 のアクションには「Python エンジン」の選択があり、どれを選ぶかで書けることが変わります。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- Python スクリプトを実行できませんでした。
- CPython インストール パスを空にすることはできません。Python インストール ディレクトリ、python.exe、または python DLL への有効なパスを指定してください。
- Python 実行可能ファイルが次の場所に見つかりません: …
- Python インストールではネットワーク パス (UNC) はサポートされていません。Python はローカルにインストールするか (例: C:\\Python312)、マップ済みのネットワーク ドライブ (例: Z:\\Python312) を使用してください。
- エージェントは … 秒以内に起動できませんでした。Python インストールとログを確認してください。

## 「Python エンジン」の違い

- 「IronPython 2.7 (組み込み)」「IronPython 3.4 (組み込み)」：PAD に入っている Python です。pandas などは使えません。
- 「CPython (3.7+)」：パソコンに自分で入れた Python を使います。

## 考えられる原因と直し方

1. **新しい書き方やライブラリを、組み込みのエンジンで動かしている。** `import pandas` や f 文字列でエラーになるなら、「CPython (3.7+)」に変えます。古い版で pandas を読み込もうとして `SyntaxError` になった、という質問があります。〔[公式](https://learn.microsoft.com/en-us/power-platform/release-plan/2026wave1/power-automate/run-python-scripts-using-current-python-versions-desktop-flows)・[投稿](https://learn.microsoft.com/en-us/answers/questions/5379333/python-module-error-in-power-automate-desktop)〕
2. **Python の場所が違う。** 「Python インストール パス」に、`python.exe` のあるフォルダーを入れます。コマンド プロンプトで `where python` と打つと分かります。`WindowsApps` の中の `python.exe` は、Store を開くための入り口のことがあるので、別の場所を選びます。〔アプリの案内・補足〕
3. **Python がネットワークの場所にある。** パソコンの中に入れるか、ドライブ文字を割り当てます。〔アプリの案内〕
4. **ほかのパソコンで動かない。** 「CPython (3.7+)」を選ぶと、動かすパソコンにも Python とライブラリが要ります。同じ場所に、同じ版を入れます。〔[公式](https://learn.microsoft.com/en-us/power-platform/release-plan/2026wave1/power-automate/run-python-scripts-using-current-python-versions-desktop-flows)・補足〕
5. **`print` した結果が空。** スクリプトのエラーは `%ScriptError%` に入ります。この変数は最初はオフなので、アクションの「生成された変数」でオンにしてから使います。結果は `print` で出し、`%PythonScriptOutput%` で受け取ります。〔補足〕
6. **`%` を書いている。** 余りの計算や文字の書式の `%` は、`%%` と2つ書きます。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-manipulation)〕

## 関連するエラー

- [PowerShell スクリプトを実行できませんでした]({{ '/errors/powershell-failed/' | relative_url }})
- [VBScript を実行できない]({{ '/errors/vbscript-failed/' | relative_url }})
- [アプリケーションを実行できない、ファイルを開けない]({{ '/errors/run-application-failed/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　スクリプト]({{ '/features/pad-actions-scripting/' | relative_url }})
