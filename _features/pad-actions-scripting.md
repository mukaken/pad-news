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
  - title: "Power Automate for desktop 2607 リリースノート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2607"
  - title: "ターミナル セッションを開くアクションの設定方法（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/terminal-emulation-open-new-session"
---

標準のアクションで足りない処理は、コードやコマンドで補えます。

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。押すと大きく表示できます。

「試した設定」と「結果」は、2026年12月25日に、バージョン 2612（11.2612.152.0）で実際に動かした記録です。主な設定だけを書いています。書いてある設定で動いたことを示すもので、ほかの選択肢は、ほとんど試していません。値は試験用で、文字の値には、ファイルから変数に読み込んで渡したものもあります。この記録がないアクションは、確認が済んでいないだけで、動かないという意味ではありません。

## スクリプト（Scripting）

スクリプトの中に `%変数名%` と書くと、実行の前にフローの変数の値に置き換わります。

- **DOS コマンドの実行**（Run DOS command）：コマンドを画面に出さずに実行し、出力、エラー、終了コードを受け取ります。文字化けするときは文字コードを変えられます。
  {% include shot.html file="features/scripting/01-run-dos-command.webp" alt="「DOS コマンドの実行」の設定画面" w="618" h="518" %}
- **VBScript の実行**（Run VBScript）：VBScript を実行し、`WScript.Echo` の出力を受け取ります。VBScript は Windows で廃止が決まっているので、新しく作るなら PowerShell が無難です。
  {% include shot.html file="features/scripting/02-run-vbscript.webp" alt="「VBScript の実行」の設定画面" w="618" h="518" %}
- **JavaScript の実行**（Run JavaScript）：Windows 上で JavaScript を実行します。Web ページの中で動かすアクションとは別のものです。
  {% include shot.html file="features/scripting/03-run-javascript.webp" alt="「JavaScript の実行」の設定画面" w="618" h="518" %}
- **PowerShell スクリプトの実行**（Run PowerShell script）：PowerShell を実行し、`Write-Output` の出力を受け取ります。
  {% include shot.html file="features/scripting/04-run-powershell-script.webp" alt="「PowerShell スクリプトの実行」の設定画面" w="618" h="518" %}
- **Python スクリプトの実行**（Run Python script）：Python を実行し、`print` の出力を受け取ります。内蔵の IronPython 2.7（既定）と 3.4 のほか、2607 からは自分で入れた CPython 3.7 以降も使えます。使うには、「Python エンジン」で CPython を選び、「Python インストール パス」にインストール先を指定します。
  {% include shot.html file="features/scripting/05-run-python-script.webp" alt="「Python スクリプトの実行」の設定画面" w="618" h="518" %}
- **.NET スクリプト実行**（Run .NET script）：C# か VB.NET のコードを実行します。対応している版は C# 5.0 と VB.NET 11.0 です。入出力のパラメーターを自分で決められ、DLL も読み込めます。出力用のパラメーターには、コードの中で必ず値を入れます。空（null）のままだとエラーになります。
  {% include shot.html file="features/scripting/06-run-net-script.webp" alt="「.NET スクリプト実行」の設定画面" w="618" h="529" %}

PowerShell、VBScript、DOS、Python、JavaScript のアクションでは、やりたいことを文章で書いて Copilot にコードを作らせる機能もあります。使えるのは日本を含む18の国と地域の環境で、職場または学校アカウントが必要です。

## CMD セッション（CMD session）

コマンドプロンプトを開いたままにして、続けて何度もやり取りしたいときに使います。

- **CMD セッションを開く**（Open CMD session）：コマンドプロンプトのセッションを始めます。
  <span class="tested"><b>試した設定：</b>作業ディレクトリは空欄（既定）、コード ページの変更はオフ（既定）</span>
  <span class="tested"><b>結果：</b>セッションの変数ができた。</span>
  {% include shot.html file="features/cmd-session/01-open-cmd-session.webp" alt="「CMD セッションを開く」の設定画面" w="582" h="393" %}
- **CMD セッションに書き込む**（Write to CMD session）：開いているセッションにコマンドを送ります。
  <span class="tested"><b>試した設定：</b>カンマだけの文字、Enter を送る（既定）</span>
  <span class="tested"><b>結果：</b>エラーなく終わった。何も起こさない文字で試したので、コマンドの結果は見ていない。</span>
  {% include shot.html file="features/cmd-session/03-write-to-cmd-session.webp" alt="「CMD セッションに書き込む」の設定画面" w="582" h="393" %}
- **CMD セッションでテキストを待機**（Wait for text on CMD session）：指定した文字が出力に現れるまで待ちます。正規表現も使えます。
  <span class="tested"><b>試した設定：</b>待機するテキスト `0`、正規表現はオフ（既定）</span>
  <span class="tested"><b>結果：</b>開いた直後の表示にある文字なので、待たずに次へ進んだ。</span>
  {% include shot.html file="features/cmd-session/04-wait-for-text-on-cmd-session.webp" alt="「CMD セッションでテキストを待機」の設定画面" w="582" h="429" %}
- **CMD セッションから読み取る**（Read from CMD session）：出力を読み取ります。エラーの出力を分けて受け取ることもできます。
  <span class="tested"><b>試した設定：</b>出力とエラーを分けない（既定）</span>
  <span class="tested"><b>結果：</b>`Microsoft Windo` で始まる、開いた直後の表示がテキストで取れた。</span>
  {% include shot.html file="features/cmd-session/02-read-from-cmd-session.webp" alt="「CMD セッションから読み取る」の設定画面" w="582" h="393" %}
- **CMD セッションの終了**（Close CMD session）：セッションを閉じます。
  <span class="tested"><b>試した設定：</b>開いておいたセッション</span>
  <span class="tested"><b>結果：</b>エラーなく終わった。</span>
  {% include shot.html file="features/cmd-session/05-close-cmd-session.webp" alt="「CMD セッションの終了」の設定画面" w="620" h="295" %}

## ターミナル エミュレーション（Terminal emulation）

メインフレームや AS/400（IBM i）の端末ソフトを操作します。接続方法は Micro Focus Reflection と HLLAPI の2つです。閉じ忘れると次につながらない端末ソフトもあるので、最後に必ずセッションを閉じます。

- **ターミナル セッションを開きます**（Open terminal session）：端末ソフトにつなぎます。Micro Focus Reflection 以外では HLLAPI を選び、端末ソフトのインストール先にある HLLAPI 用の DLL を指定します。HLLAPI では端末ソフトが自動で起動しないので、先に起動しておきます。開いているセッションに接続することもできます。
  {% include shot.html file="features/terminal-emulation/01-open-terminal-session.webp" alt="「ターミナル セッションを開きます」の設定画面" w="582" h="476" %}
- **ターミナル セッションを閉じます**（Close terminal session）：つないだセッションを閉じます。
  {% include shot.html file="features/terminal-emulation/02-close-terminal-session.webp" alt="「ターミナル セッションを閉じます」の設定画面" w="582" h="393" %}
- **ターミナル セッションでカーソルを移動**（Move cursor on terminal session）：行と列を指定してカーソルを動かします。
  {% include shot.html file="features/terminal-emulation/03-move-cursor-on-terminal-session.webp" alt="「ターミナル セッションでカーソルを移動」の設定画面" w="582" h="393" %}
- **ターミナル セッションからテキストを取得**（Get text from terminal session）：項目、画面全体、カーソル位置、指定した位置のどれかから文字を読み取ります。
  {% include shot.html file="features/terminal-emulation/04-get-text-from-terminal-session.webp" alt="「ターミナル セッションからテキストを取得」の設定画面" w="582" h="429" %}
- **ターミナル セッションにテキストを設定**（Set text on terminal session）：項目かカーソル位置に文字を入れます。「@」は特別な文字として送られるので、そのまま入れたいときは「'@' 文字をリテラルとして扱います」をオンにします。
  {% include shot.html file="features/terminal-emulation/05-set-text-on-terminal-session.webp" alt="「ターミナル セッションにテキストを設定」の設定画面" w="582" h="573" %}
- **ターミナル セッションにキーを送信**（Send key to terminal session）：Enter やファンクションキーなど、端末の操作キーを送ります。
  {% include shot.html file="features/terminal-emulation/06-send-key-to-terminal-session.webp" alt="「ターミナル セッションにキーを送信」の設定画面" w="582" h="393" %}
- **ターミナル セッションでテキストを待機**（Wait for text on terminal session）：指定した文字が画面に出るまで待ちます。
  {% include shot.html file="features/terminal-emulation/07-wait-for-text-on-terminal-session.webp" alt="「ターミナル セッションでテキストを待機」の設定画面" w="582" h="429" %}
- **ターミナル セッションのテキストを検索する**（Search for text on terminal session）：画面の中で文字を探し、見つかった場所をすべて表で返します。
  {% include shot.html file="features/terminal-emulation/08-search-for-text-on-terminal-session.webp" alt="「ターミナル セッションのテキストを検索する」の設定画面" w="582" h="417" %}

## 関連するレシピ

- [Excel を PDF にする]({{ '/recipes/excel-to-pdf/' | relative_url }})

## 関連するエラー

- [PowerShell スクリプトを実行できませんでした]({{ '/errors/powershell-failed/' | relative_url }})
- [Python スクリプトを実行できませんでした]({{ '/errors/python-failed/' | relative_url }})
- [VBScript を実行できない]({{ '/errors/vbscript-failed/' | relative_url }})
- [Web ページで JavaScript 関数を実行できない]({{ '/errors/javascript-not-run/' | relative_url }})
