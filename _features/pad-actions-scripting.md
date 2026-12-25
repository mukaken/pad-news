---
layout: post
title: "PADのアクション一覧　スクリプト・CMDセッション・ターミナル エミュレーション"
date: 2026-12-24 11:44:00 +0900
group: actions
categories: [features]
summary: "PowerShell や Python などのコードの実行、コマンドプロンプトの操作、メインフレーム端末の操作をするアクション19個です。"
sources:
  - title: "スクリプトのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/scripting"
  - title: "CMD セッションのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/cmd"
  - title: "ターミナル エミュレーションのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/terminalemulation"
---

標準のアクションで足りない処理は、コードやコマンドで補えます。

## スクリプト（Scripting）

スクリプトの中に `%変数名%` と書くと、実行の前にフローの変数の値に置き換わります。

- **DOS コマンドの実行**（Run DOS command）：コマンドを画面に出さずに実行し、出力、エラー、終了コードを受け取ります。文字化けするときは文字コードを変えられます。
- **VBScript の実行**（Run VBScript）：VBScript を実行し、`WScript.Echo` の出力を受け取ります。VBScript は Windows で廃止が決まっているので、新しく作るなら PowerShell が無難です。
- **JavaScript の実行**（Run JavaScript）：Windows 上で JavaScript を実行します。Web ページの中で動かすアクションとは別のものです。
- **PowerShell スクリプトの実行**（Run PowerShell script）：PowerShell を実行し、`Write-Output` の出力を受け取ります。
- **Python スクリプトの実行**（Run Python script）：Python を実行し、`print` の出力を受け取ります。内蔵の 2.7 と 3.4 のほか、2607 からは自分で入れた CPython 3.7 以降も使えます。
- **.NET スクリプト実行**（Run .NET script）：C# か VB.NET のコードを実行します。入出力のパラメーターを自分で決められ、DLL も読み込めます。

PowerShell、VBScript、DOS、Python、JavaScript のアクションでは、やりたいことを文章で書いて Copilot にコードを作らせる機能もあります。使えるのは日本を含む18の国と地域の環境で、職場または学校アカウントが必要です。

## CMD セッション（CMD session）

コマンドプロンプトを開いたままにして、続けて何度もやり取りしたいときに使います。

- **CMD セッションを開く**（Open CMD session）：コマンドプロンプトのセッションを始めます。
- **CMD セッションに書き込む**（Write to CMD session）：開いているセッションにコマンドを送ります。
- **CMD セッションでテキストを待機**（Wait for text on CMD session）：指定した文字が出力に現れるまで待ちます。正規表現も使えます。
- **CMD セッションから読み取る**（Read from CMD session）：出力を読み取ります。エラーの出力を分けて受け取ることもできます。
- **CMD セッションの終了**（Close CMD session）：セッションを閉じます。

## ターミナル エミュレーション（Terminal emulation）

メインフレームや AS/400（IBM i）の端末ソフトを操作します。接続方法は Micro Focus Reflection と HLLAPI の2つです。閉じ忘れると次につながらない端末ソフトもあるので、最後に必ずセッションを閉じます。

- **ターミナル セッションを開きます**（Open terminal session）：端末ソフトにつなぎます。HLLAPI の場合は、先に端末ソフトを起動しておきます。開いているセッションに接続することもできます。
- **ターミナル セッションを閉じます**（Close terminal session）：つないだセッションを閉じます。
- **ターミナル セッションでカーソルを移動**（Move cursor on terminal session）：行と列を指定してカーソルを動かします。
- **ターミナル セッションからテキストを取得**（Get text from terminal session）：項目、画面全体、カーソル位置、指定した位置のどれかから文字を読み取ります。
- **ターミナル セッションにテキストを設定**（Set text on terminal session）：項目かカーソル位置に文字を入れます。
- **ターミナル セッションにキーを送信**（Send key to terminal session）：Enter やファンクションキーなど、端末の操作キーを送ります。
- **ターミナル セッションでテキストを待機**（Wait for text on terminal session）：指定した文字が画面に出るまで待ちます。
- **ターミナル セッションのテキストを検索する**（Search for text on terminal session）：画面の中で文字を探し、見つかった場所をすべて表で返します。
