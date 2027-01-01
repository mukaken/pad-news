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

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。押すと大きく表示できます。

「試した設定」と「結果」は、2026年12月25日に、バージョン 2612（11.2612.152.0）で実際に動かした記録です。主な設定だけを書いています。書いてある設定で動いたことを示すもので、ほかの選択肢は、ほとんど試していません。値は試験用で、文字の値には、ファイルから変数に読み込んで渡したものもあります。この記録がないアクションは、確認が済んでいないだけで、動かないという意味ではありません。

## Word

Word 2013 以降が必要です。OneDrive や SharePoint と同期しているフォルダーのファイルでは「見つからない」エラーになることがあり、公式では手元にコピーして作業する方法が案内されています。

- **Word を起動する**（Launch Word）：空の文書か、すでにある文書を開きます。
  <span class="tested"><b>試した設定：</b>空のドキュメント（既定）、インスタンスを表示する（既定）</span>
  <span class="tested"><b>結果：</b>Word が開き、インスタンスの変数ができた。初回は Word の「新しいファイルの自動作成」の画面が出て、答えるまでフローが進まなかった。</span>
  {% include shot.html file="features/word/01-launch-word.webp" alt="「Word を起動する」の設定画面" w="582" h="393" %}
- **実行中の Word に接続する**（Attach to running Word）：すでに開いている文書をつかみます。
  <span class="tested"><b>試した設定：</b>開いている試験用の文書</span>
  <span class="tested"><b>結果：</b>インスタンスの変数ができ、「Word を閉じる」に使えた。</span>
  {% include shot.html file="features/word/02-attach-to-running-word.webp" alt="「実行中の Word に接続する」の設定画面" w="582" h="393" %}
- **Word 文書から読み取る**（Read from Word document）：文書全体、指定したページ、ブックマークの文字を読み取ります。書式は残りません。
  <span class="tested"><b>試した設定：</b>文書全体（既定）</span>
  <span class="tested"><b>結果：</b>書き込んでおいた `文書 1` が返った。</span>
  {% include shot.html file="features/word/05-read-from-word-document.webp" alt="「Word 文書から読み取る」の設定画面" w="582" h="393" %}
- **Word 文書に書き込む**（Write to Word document）：文書の最初か最後、ブックマークの前か後に文字を足します。
  <span class="tested"><b>試した設定：</b>`文書 1`、先頭（既定）、新しい行を追加するはオフ（既定）</span>
  <span class="tested"><b>結果：</b>直後に読み取ると、同じ文字が返った。</span>
  {% include shot.html file="features/word/06-write-to-word-document.webp" alt="「Word 文書に書き込む」の設定画面" w="582" h="456" %}
- **Word 文書に画像を挿入する**（Insert image in Word document）：ファイルかクリップボードの画像を、最初、最後、ブックマーク、指定した文字の前後に入れます。
  <span class="tested"><b>試した設定：</b>先頭（既定）、クリップボードの画像</span>
  <span class="tested"><b>結果：</b>エラーなく終わった。入った画像は目で見ていない。</span>
  {% include shot.html file="features/word/07-insert-image-in-word-document.webp" alt="「Word 文書に画像を挿入する」の設定画面" w="582" h="393" %}
- **Word 文書内の単語を検索して置換する**（Find and replace words in Word document）：文字を探して置き換えます。既定では最初に見つかった1つだけなので、全部を置き換えるときは「すべての一致」をオンにします。ひな形に名前や日付を差し込むときに便利です。
  <span class="tested"><b>試した設定：</b>`文書 1` を `591352` に、すべての一致はオフ（既定）</span>
  <span class="tested"><b>結果：</b>直後に読み取ると、`591352` に変わっていた。</span>
  {% include shot.html file="features/word/08-find-and-replace-words-in-word-document.webp" alt="「Word 文書内の単語を検索して置換する」の設定画面" w="582" h="535" %}
- **Word を保存**（Save Word）：上書き保存か、形式を選んで別名で保存します。
  <span class="tested"><b>試した設定：</b>ドキュメントを保存（既定）</span>
  <span class="tested"><b>結果：</b>エラーなく終わった。中身を変えていない文書では、更新時刻は変わらなかった。</span>
  {% include shot.html file="features/word/03-save-word.webp" alt="「Word を保存」の設定画面" w="582" h="393" %}
- **Word を閉じる**（Close Word）：文書を閉じます。既定では保存しません。
  <span class="tested"><b>試した設定：</b>ドキュメントを保存しない（既定）</span>
  <span class="tested"><b>結果：</b>エラーなく終わった。</span>
  {% include shot.html file="features/word/04-close-word.webp" alt="「Word を閉じる」の設定画面" w="582" h="393" %}

## Access

Access 2013 以降が必要です。表、クエリ、マクロの名前は、データベースの中の名前とぴったり合わせます。テーブルの読み取りとクエリの実行では、添付ファイルやバイナリの列は取得できません。

- **Access を起動します**（Launch Access）：データベースを開きます。パスワードや排他モードも指定できます。
  <span class="tested"><b>試した設定：</b>試験用のデータベース、インスタンスを表示する（既定）</span>
  <span class="tested"><b>結果：</b>Access が開き、インスタンスの変数ができた。</span>
  {% include shot.html file="features/access/01-launch-access.webp" alt="「Access を起動します」の設定画面" w="582" h="417" %}
- **Access テーブルを読み取ります**（Read Access table）：表の中身を読み取ります。
  <span class="tested"><b>試した設定：</b>テーブル名 T1</span>
  <span class="tested"><b>結果：</b>2行2列のデータテーブルになった。</span>
  {% include shot.html file="features/access/02-read-access-table.webp" alt="「Access テーブルを読み取ります」の設定画面" w="582" h="393" %}
- **Access クエリを実行します**（Run Access query）：保存してある選択クエリかアクションクエリを実行し、結果か変わった行数を受け取ります。
  <span class="tested"><b>試した設定：</b>クエリ名 Q1、選択クエリ（既定）</span>
  <span class="tested"><b>結果：</b>1行2列のデータテーブルになった。</span>
  {% include shot.html file="features/access/03-run-access-query.webp" alt="「Access クエリを実行します」の設定画面" w="582" h="403" %}
- **Access マクロを実行します**（Run Access macro）：保存してあるマクロを実行します。VBA のマクロにも対応しています。
  {% include shot.html file="features/access/04-run-access-macro.webp" alt="「Access マクロを実行します」の設定画面" w="582" h="393" %}
- **Access を閉じる**（Close Access）：データベースを閉じます。既定では変更を保存しないので、残したいときは「変更を保存する」を選びます。
  <span class="tested"><b>試した設定：</b>変更を保存しない（既定）</span>
  <span class="tested"><b>結果：</b>エラーなく閉じた。</span>
  {% include shot.html file="features/access/05-close-access.webp" alt="「Access を閉じる」の設定画面" w="582" h="393" %}

## データベース（Database）

- **SQL 接続を開く**（Open SQL connection）：データベースにつなぎます。接続の種類は OLE DB/ODBC（既定）、Oracle、SQL Server から選べます。Oracle は 2609、SQL Server は 2611 で加わりました。OLE DB と ODBC では64ビットのドライバー、Oracle では自分で用意するクライアントライブラリが必要です。
  {% include shot.html file="features/database/01-open-sql-connection.webp" alt="「SQL 接続を開く」の設定画面" w="582" h="393" %}
- **SQL ステートメントの実行**（Execute SQL statement）：SQL を実行し、結果をデータテーブルで受け取ります。待ち時間の上限は既定で30秒です。Copilot に SQL を書かせる機能（プレビュー）は、米国の環境で、職場または学校アカウントを使う場合だけ使えます。
  {% include shot.html file="features/database/02-execute-sql-statement.webp" alt="「SQL ステートメントの実行」の設定画面" w="582" h="543" %}
- **SQL 接続を閉じる**（Close SQL connection）：接続を閉じます。
  {% include shot.html file="features/database/03-close-sql-connection.webp" alt="「SQL 接続を閉じる」の設定画面" w="620" h="295" %}

接続文字列を指定すれば、Excel や Access のファイルにも SQL を実行できます。

## PowerPoint（公式リファレンスにまだ載っていないグループ）

{% include plan-line.html plan="unclear" text="公式の一覧にまだ載っていないため、料金の条件を確かめられていません。" %}

2607 で加わったグループです。Learn のアクション一覧にはまだページがないため、できることで紹介します。アプリに入っているアクションは10個です。

- **Launch PowerPoint**：PowerPoint を起動し、新しいファイルか、すでにあるファイルを開きます。
  <span class="tested"><b>試した設定：</b>with a blank presentation（既定）</span>
  <span class="tested"><b>結果：</b>PowerPoint が開き、インスタンスの変数ができた。</span>
  {% include shot.html file="features/powerpoint/01-launch-powerpoint.webp" alt="「Launch PowerPoint」の設定画面" w="582" h="393" %}
- **Attach to running PowerPoint**：開いているプレゼンテーションをつかみます。
  <span class="tested"><b>試した設定：</b>開いている試験用のファイル</span>
  <span class="tested"><b>結果：</b>インスタンスの変数ができ、「Close PowerPoint」に使えた。</span>
  {% include shot.html file="features/powerpoint/07-attach-to-running-powerpoint.webp" alt="「Attach to running PowerPoint」の設定画面" w="582" h="393" %}
- **Add slide to PowerPoint**：スライドを足します。
  <span class="tested"><b>試した設定：</b>as last slide（既定）を2回</span>
  <span class="tested"><b>結果：</b>スライドの番号 1 と 2 が返った。空のプレゼンテーションは、スライド0枚から始まる。</span>
  {% include shot.html file="features/powerpoint/02-add-slide-to-powerpoint.webp" alt="「Add slide to PowerPoint」の設定画面" w="582" h="393" %}
- **Delete slide from PowerPoint**：スライドを消します。
  <span class="tested"><b>試した設定：</b>last slide（既定）</span>
  <span class="tested"><b>結果：</b>エラーなく終わった。残りの枚数は見ていない。</span>
  {% include shot.html file="features/powerpoint/05-delete-slide-from-powerpoint.webp" alt="「Delete slide from PowerPoint」の設定画面" w="582" h="393" %}
- **Copy and paste slide in PowerPoint**：スライドをコピーします。別のファイルにもコピーできます。
  <span class="tested"><b>試した設定：</b>コピー元 1、コピー先 1（どちらも既定）、同じファイルの中</span>
  <span class="tested"><b>結果：</b>エラーなく終わった。コピーしたスライドは目で見ていない。</span>
  {% include shot.html file="features/powerpoint/06-copy-and-paste-slide-in-powerpoint.webp" alt="「Copy and paste slide in PowerPoint」の設定画面" w="582" h="393" %}
- **Move PowerPoint slide**：スライドを移動します。
  <span class="tested"><b>試した設定：</b>移動元 1、移動先 1（どちらも既定）</span>
  <span class="tested"><b>結果：</b>エラーなく終わった。同じ位置どうしなので、動いたかは見ていない。</span>
  {% include shot.html file="features/powerpoint/08-move-powerpoint-slide.webp" alt="「Move PowerPoint slide」の設定画面" w="582" h="393" %}
- **Read from PowerPoint**：スライドの内容を読み取ります。
  <span class="tested"><b>試した設定：</b>Whole Presentation（既定）</span>
  <span class="tested"><b>結果：</b>書き込んでおいた `1` が返った。</span>
  {% include shot.html file="features/powerpoint/09-read-from-powerpoint.webp" alt="「Read from PowerPoint」の設定画面" w="582" h="393" %}
- **Write to PowerPoint**：スライドに文字を書き込みます。
  <span class="tested"><b>試した設定：</b>文字 `1`、first slide（既定）</span>
  <span class="tested"><b>結果：</b>直後に読み取ると、同じ文字が返った。</span>
  {% include shot.html file="features/powerpoint/10-write-to-powerpoint.webp" alt="「Write to PowerPoint」の設定画面" w="582" h="456" %}
- **Save PowerPoint**：保存します。
  <span class="tested"><b>試した設定：</b>Save presentation（既定）</span>
  <span class="tested"><b>結果：</b>エラーなく終わった。中身を変えていないファイルでは、更新時刻は変わらなかった。</span>
  {% include shot.html file="features/powerpoint/03-save-powerpoint.webp" alt="「Save PowerPoint」の設定画面" w="582" h="393" %}
- **Close PowerPoint**：PowerPoint を閉じます。
  <span class="tested"><b>試した設定：</b>Do not save presentation（既定）</span>
  <span class="tested"><b>結果：</b>PowerPoint が終了した。</span>
  {% include shot.html file="features/powerpoint/04-close-powerpoint.webp" alt="「Close PowerPoint」の設定画面" w="582" h="393" %}

PowerPoint のアクションは、日本語の画面でも英語の名前で表示されます。

## 関連するレシピ

- [Word のひな形に名前や金額を差し込む]({{ '/recipes/word-template/' | relative_url }})

## 関連するエラー

- [データ ソースに接続できません]({{ '/errors/db-connect-failed/' | relative_url }})
- [SQL ステートメントでエラーが発生しました]({{ '/errors/sql-statement-error/' | relative_url }})
