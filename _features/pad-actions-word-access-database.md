---
layout: post
title: "PADのアクション一覧　Word・PowerPoint・Access・データベース"
date: 2026-12-24 11:49:00 +0900
group: actions
categories: [features]
summary: "Word の文書、Access のデータベース、SQL の実行を扱うアクション16個と、2607 で加わった PowerPoint のアクションを紹介します。"
sources:
  - title: "Wordのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/word"
  - title: "Accessのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/access"
  - title: "データベースのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/database"
  - title: "Power Automate for desktop 2607 リリースノート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2607"
  - title: "Power Automate for desktop 2609 リリースノート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2609"
  - title: "Power Automate for desktop 2611 リリースノート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2611"
---

どのグループも、最初に「起動」か「開く」のアクションで対象をつかみ、最後に閉じます。

## Word

Word 2013 以降が必要です。OneDrive や SharePoint と同期しているフォルダーのファイルでは「見つからない」エラーになることがあり、公式では手元にコピーして作業する方法が案内されています。

- **Word を起動する**（Launch Word）：空の文書か、すでにある文書を開きます。
- **実行中の Word に接続する**（Attach to running Word）：すでに開いている文書をつかみます。
- **Word 文書から読み取る**（Read from Word document）：文書全体、指定したページ、ブックマークの文字を読み取ります。書式は残りません。
- **Word 文書に書き込む**（Write to Word document）：文書の最初か最後、ブックマークの前か後に文字を足します。
- **Word 文書に画像を挿入する**（Insert image in Word document）：ファイルかクリップボードの画像を、最初、最後、ブックマーク、指定した文字の前後に入れます。
- **Word 文書内の単語を検索して置換する**（Find and replace words in Word document）：文字を探して置き換えます。ひな形に名前や日付を差し込むときに便利です。
- **Word を保存**（Save Word）：上書き保存か、形式を選んで別名で保存します。
- **Word を閉じる**（Close Word）：文書を閉じます。既定では保存しません。

## Access

Access 2013 以降が必要です。表、クエリ、マクロの名前は、データベースの中の名前とぴったり合わせます。テーブルの読み取りとクエリの実行では、添付ファイルやバイナリの列は取得できません。

- **Access を起動します**（Launch Access）：データベースを開きます。パスワードや排他モードも指定できます。
- **Access テーブルを読み取ります**（Read Access table）：表の中身を読み取ります。
- **Access クエリを実行します**（Run Access query）：保存してある選択クエリかアクションクエリを実行し、結果か変わった行数を受け取ります。
- **Access マクロを実行します**（Run Access macro）：保存してあるマクロを実行します。VBA のマクロにも対応しています。
- **Access を閉じる**（Close Access）：データベースを閉じます。変更を保存するかを選べます。

## データベース（Database）

- **SQL 接続を開く**（Open SQL connection）：データベースにつなぎます。接続の種類は OLE DB/ODBC（既定）、Oracle、SQL Server から選べます。Oracle は 2609、SQL Server は 2611 で加わりました。OLE DB と ODBC では64ビットのドライバー、Oracle では自分で用意するクライアントライブラリが必要です。
- **SQL ステートメントの実行**（Execute SQL statement）：SQL を実行し、結果をデータテーブルで受け取ります。待ち時間の上限は既定で30秒です。Copilot に SQL を書かせる機能（プレビュー）は、米国の環境だけで使えます。
- **SQL 接続を閉じる**（Close SQL connection）：接続を閉じます。

接続文字列を指定すれば、Excel や Access のファイルにも SQL を実行できます。

## PowerPoint（公式リファレンスにまだ載っていないグループ）

2607 で加わったグループです。Learn のアクション一覧にはまだページがないため、できることで紹介します。アプリに入っているアクションは10個です。

- **Launch PowerPoint**：PowerPoint を起動し、新しいファイルか、すでにあるファイルを開きます。
- **Attach to running PowerPoint**：開いているプレゼンテーションをつかみます。
- **Add PowerPoint slide**：スライドを足します。
- **Delete PowerPoint slide**：スライドを消します。
- **Copy and paste PowerPoint slide**：スライドをコピーします。別のファイルにもコピーできます。
- **Move PowerPoint slide**：スライドを移動します。
- **Read from PowerPoint**：スライドの内容を読み取ります。
- **Write to PowerPoint**：スライドに文字を書き込みます。
- **Save PowerPoint**：保存します。
- **Close PowerPoint**：PowerPoint を閉じます。

PowerPoint の英語名はアプリの内部の名前をもとにしたもので、画面の表示と少し違うことがあります。
