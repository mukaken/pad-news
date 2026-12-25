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

## ファイル（File）

- **ファイルが存在する場合**（If file exists）：ファイルがあるかどうかで処理を分けます。
- **ファイルを待機します**（Wait for file）：ファイルが作られるか、消されるまで待ちます。
- **ファイルのコピー**（Copy file(s)）：1つ以上のファイルを別のフォルダーにコピーします。同じ名前があるときは、何もしないか上書きするかを選びます。
- **ファイルの移動**（Move file(s)）：ファイルを別のフォルダーに移します。
- **ファイルの削除**（Delete file(s)）：ファイルを消します。
- **ファイルの名前を変更する**（Rename file(s)）：新しい名前を付ける、文字の追加、削除、置き換え、拡張子の変更、日時の付加、連番の7通りで、まとめて名前を変えられます。
- **ファイルからテキストを読み取る**（Read text from file）：中身を1つの文字として、または1行ずつのリストとして読みます。
- **テキストをファイルに書き込む**（Write text to file）：文字をファイルに書きます。ファイルがなければ作り、上書きか追記かを選べます。
- **CSV ファイルから読み取る**（Read from CSV file）：CSV をデータテーブルに読み込みます。文字コード、区切り文字、1行目を列名にするかを選べます。
- **CSV ファイルに書き込む**（Write to CSV file）：データテーブル、データ行、リストを CSV に書き出します。
- **ファイル パス部分を取得**（Get file path part）：パスを、ドライブ、フォルダー、ファイル名、拡張子などに分けます。
- **一時ファイルの取得**（Get temporary file）：名前が重ならない、空の一時ファイルを作ります。
- **ファイルを Base64 に変換する**（Convert file to Base64）：ファイルを Base64 の文字に変えます。API にファイルを送るときに使います。
- **Base64 をファイルに変換する**（Convert Base64 to file）：Base64 の文字をファイルに戻します。
- **ファイルをバイナリ データに変換**（Convert file to binary data）：ファイルをバイナリデータに変えます。クラウドコネクタのアクションにファイルを渡すときに必要です。
- **バイナリ データをファイルに変換**（Convert binary data to file）：バイナリデータをファイルとして保存します。

## フォルダー（Folder）

- **フォルダーが存在する場合**（If folder exists）：フォルダーがあるかどうかで処理を分けます。
- **フォルダー内のファイルを取得**（Get files in folder）：ファイルの一覧をリストで取り出します。`*.xlsx;*.csv` のような絞り込み、サブフォルダーも含める設定、並べ替えができます。
- **フォルダー内のサブフォルダーを取得**（Get subfolders in folder）：サブフォルダーの一覧を取り出します。
- **フォルダーの作成**（Create folder）：新しいフォルダーを作ります。
- **フォルダーの削除**（Delete folder）：フォルダーを中身ごと消します。中のファイルも全部なくなるので注意してください。
- **フォルダーを空にする**（Empty folder）：フォルダーを残して、中身だけを消します。
- **フォルダーをコピー**（Copy folder）：フォルダーを別の場所にコピーします。パスの最後に `\` を付けると、中身だけをコピーします。
- **フォルダーを移動**（Move folder）：フォルダーを別の場所に移します。
- **フォルダーの名前を変更**（Rename folder）：フォルダーの名前を変えます。
- **特別なフォルダーを取得**（Get special folder）：デスクトップやスタートアップなど、特別なフォルダーのパスを取得します。使う人や PC が変わっても動くフローを作れます。

## 圧縮（Compression）

- **ZIP ファイル**（ZIP files）：ファイルやフォルダーを ZIP にまとめます。圧縮の強さとパスワードを指定でき、すでにある ZIP に足すこともできます。
- **ファイルの解凍**（Unzip files）：ZIP を解凍します。取り出すファイルや除くファイルを `*.txt` のような形で指定できます。同じ名前のファイルは上書きされます。
