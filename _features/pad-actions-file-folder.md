---
layout: post
title: "PADのアクション一覧　ファイル・フォルダー・圧縮"
date: 2026-12-24 11:45:00 +0900
group: actions
categories: [features]
summary: "ファイルのコピーや名前の変更、CSV の読み書き、フォルダーの整理、ZIP の作成と解凍をするアクション28個です。"
sources:
  - title: "ファイルのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "フォルダーのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/folder"
  - title: "圧縮のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/compression"
---

日々の片付けや、受け渡しの自動化で出番の多いグループです。

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。押すと大きく表示できます。

## ファイル（File）

- **ファイルが存在する場合**（If file exists）：ファイルがあるかどうかで処理を分けます。
  {% include shot.html file="features/file/01-if-file-exists.webp" alt="「ファイルが存在する場合」の設定画面" w="658" h="318" %}
- **ファイルを待機します**（Wait for file）：ファイルが作られるか、消されるまで待ちます。
  {% include shot.html file="features/file/02-wait-for-file.webp" alt="「ファイルを待機します」の設定画面" w="618" h="418" %}
- **ファイルのコピー**（Copy file(s)）：1つ以上のファイルを別のフォルダーにコピーします。同じ名前があるときは、既定では何もしません。上書きも選べます。
  {% include shot.html file="features/file/03-copy-file.webp" alt="「ファイルのコピー」の設定画面" w="618" h="418" %}
- **ファイルの移動**（Move file(s)）：ファイルを別のフォルダーに移します。移動先に同じ名前があるときは、既定では何もしません。上書きも選べます。
  {% include shot.html file="features/file/04-move-file.webp" alt="「ファイルの移動」の設定画面" w="582" h="393" %}
- **ファイルの削除**（Delete file(s)）：ファイルを消します。
  {% include shot.html file="features/file/05-delete-file.webp" alt="「ファイルの削除」の設定画面" w="618" h="418" %}
- **ファイルの名前を変更する**（Rename file(s)）：新しい名前を付ける、文字の追加、削除、置き換え、拡張子の変更、日時の付加、連番の7通りで、まとめて名前を変えられます。
  {% include shot.html file="features/file/06-rename-file.webp" alt="「ファイルの名前を変更する」の設定画面" w="582" h="476" %}
- **ファイルからテキストを読み取る**（Read text from file）：中身を1つの文字として、または1行ずつのリストとして読みます。
  {% include shot.html file="features/file/07-read-text-from-file.webp" alt="「ファイルからテキストを読み取る」の設定画面" w="618" h="418" %}
- **テキストをファイルに書き込む**（Write text to file）：文字をファイルに書きます。ファイルがなければ作り、上書き（既定）か追記かを選べます。文字コードの既定は Unicode で、「ファイルからテキストを読み取る」の既定の UTF-8 とは違います。
  {% include shot.html file="features/file/08-write-text-to-file.webp" alt="「テキストをファイルに書き込む」の設定画面" w="618" h="535" %}
- **CSV ファイルから読み取る**（Read from CSV file）：CSV をデータテーブルに読み込みます。文字コード、区切り文字、1行目を列名にするかを選べます。
  {% include shot.html file="features/file/09-read-from-csv-file.webp" alt="「CSV ファイルから読み取る」の設定画面" w="618" h="418" %}
- **CSV ファイルに書き込む**（Write to CSV file）：データテーブル、データ行、リストを CSV に書き出します。既定では、すでにある内容を上書きし、列名は書き出しません。列名も出すには「列名を含めます」をオンにします（すでに中身のあるファイルに追記するときは入りません）。
  {% include shot.html file="features/file/10-write-to-csv-file.webp" alt="「CSV ファイルに書き込む」の設定画面" w="582" h="393" %}
- **ファイル パス部分を取得**（Get file path part）：パスを、ドライブ、フォルダー、ファイル名、拡張子などに分けます。
  {% include shot.html file="features/file/11-get-file-path-part.webp" alt="「ファイル パス部分を取得」の設定画面" w="582" h="393" %}
- **一時ファイルの取得**（Get temporary file）：名前が重ならない、空の一時ファイルを作ります。
  {% include shot.html file="features/file/12-get-temporary-file.webp" alt="「一時ファイルの取得」の設定画面" w="582" h="393" %}
- **ファイルを Base64 に変換する**（Convert file to Base64）：ファイルを Base64 の文字に変えます。API にファイルを送るときに使います。
  {% include shot.html file="features/file/13-convert-file-to-base64.webp" alt="「ファイルを Base64 に変換する」の設定画面" w="582" h="393" %}
- **Base64 をファイルに変換する**（Convert Base64 to file）：Base64 の文字をファイルに戻します。同じ名前のファイルがあるときは、既定では何もしないので、書き直すなら上書きを選びます。
  {% include shot.html file="features/file/14-convert-base64-to-file.webp" alt="「Base64 をファイルに変換する」の設定画面" w="582" h="393" %}
- **ファイルをバイナリ データに変換**（Convert file to binary data）：ファイルをバイナリデータに変えます。クラウドコネクタのアクションにファイルを渡すときに必要です。
  {% include shot.html file="features/file/15-convert-file-to-binary-data.webp" alt="「ファイルをバイナリ データに変換」の設定画面" w="582" h="393" %}
- **バイナリ データをファイルに変換**（Convert binary data to file）：バイナリデータをファイルとして保存します。同じ名前のファイルがあるときは、既定では何もしないので、書き直すなら上書きを選びます。
  {% include shot.html file="features/file/16-convert-binary-data-to-file.webp" alt="「バイナリ データをファイルに変換」の設定画面" w="582" h="393" %}

## フォルダー（Folder）

- **フォルダーが存在する場合**（If folder exists）：フォルダーがあるかどうかで処理を分けます。
  {% include shot.html file="features/folder/01-if-folder-exists.webp" alt="「フォルダーが存在する場合」の設定画面" w="620" h="299" %}
- **フォルダー内のファイルを取得**（Get files in folder）：ファイルの一覧をリストで取り出します。`*.xlsx;*.csv` のような絞り込み、サブフォルダーも含める設定、並べ替えができます。
  {% include shot.html file="features/folder/03-get-files-in-folder.webp" alt="「フォルダー内のファイルを取得」の設定画面" w="582" h="417" %}
- **フォルダー内のサブフォルダーを取得**（Get subfolders in folder）：サブフォルダーの一覧を取り出します。
  {% include shot.html file="features/folder/02-get-subfolders-in-folder.webp" alt="「フォルダー内のサブフォルダーを取得」の設定画面" w="582" h="417" %}
- **フォルダーの作成**（Create folder）：新しいフォルダーを作ります。
  {% include shot.html file="features/folder/04-create-folder.webp" alt="「フォルダーの作成」の設定画面" w="582" h="393" %}
- **フォルダーの削除**（Delete folder）：フォルダーを中身ごと消します。中のファイルも全部なくなるので注意してください。
  {% include shot.html file="features/folder/05-delete-folder.webp" alt="「フォルダーの削除」の設定画面" w="582" h="393" %}
- **フォルダーを空にする**（Empty folder）：フォルダーを残して、中身だけを消します。
  {% include shot.html file="features/folder/06-empty-folder.webp" alt="「フォルダーを空にする」の設定画面" w="582" h="393" %}
- **フォルダーをコピー**（Copy folder）：フォルダーを別の場所にコピーします。ふつうはフォルダーごと宛先の中に入り、「コピーするフォルダー」のパスの最後に `\` を付けると、中身だけをコピーします。同じフォルダーがすでにあるときは、既定では何もしません。上書きも選べますが、名前の違う元のファイルは残ります。
  {% include shot.html file="features/folder/07-copy-folder.webp" alt="「フォルダーをコピー」の設定画面" w="582" h="393" %}
- **フォルダーを移動**（Move folder）：フォルダーを別の場所に移します。
  {% include shot.html file="features/folder/08-move-folder.webp" alt="「フォルダーを移動」の設定画面" w="582" h="393" %}
- **フォルダーの名前を変更**（Rename folder）：フォルダーの名前を変えます。
  {% include shot.html file="features/folder/09-rename-folder.webp" alt="「フォルダーの名前を変更」の設定画面" w="582" h="393" %}
- **特別なフォルダーを取得**（Get special folder）：デスクトップやスタートアップなど、特別なフォルダーのパスを取得します。使う人や PC が変わっても動くフローを作れます。
  {% include shot.html file="features/folder/10-get-special-folder.webp" alt="「特別なフォルダーを取得」の設定画面" w="620" h="301" %}

## 圧縮（Compression）

- **ZIP ファイル**（ZIP files）：ファイルやフォルダーを ZIP にまとめます。圧縮の強さとパスワードを指定でき、すでにある ZIP に足すこともできます。そのとき、中に同じ名前のファイルやフォルダーがあると上書きします。
  {% include shot.html file="features/compression/01-zip-files.webp" alt="「ZIP ファイル」の設定画面" w="582" h="476" %}
- **ファイルの解凍**（Unzip files）：ZIP を解凍します。取り出すファイルや除くファイルを `*.txt` のような形で指定できます。同じ名前のファイルは上書きされます。
  {% include shot.html file="features/compression/02-unzip-files.webp" alt="「ファイルの解凍」の設定画面" w="582" h="440" %}
