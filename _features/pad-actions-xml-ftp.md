---
layout: post
title: "PADのアクション一覧　XML と FTP"
date: 2026-12-24 11:55:00 +0900
group: actions
categories: [features]
summary: "XML の読み書きと、FTP サーバーとのファイルのやり取りをするアクション25個を紹介します。"
sources:
  - title: "XMLのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/xml"
  - title: "FTPのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/ftp"
---

システムどうしのデータの受け渡しで使うグループです。

## XML

場所の指定には XPath を使います。

- **ファイルから XML を読み取る**（Read XML from file）：XML ファイルを読み込みます。
- **XML をファイルに書き込む**（Write XML to file）：XML をファイルに保存します。字下げで見やすく整えられます。
- **XPath 式を実行します**（Execute XPath expression）：XPath で条件に合う値を取り出します。
- **XML 要素の値を取得**（Get XML element value）：要素の値を、文字、数値、日時、真偽値のどれかで取り出します。
- **XML 要素の値を設定**（Set XML element value）：要素の値を書き換えます。
- **XML 要素の属性を取得**（Get XML element attribute）：要素の属性の値を取り出します。
- **XML 要素の属性を設定**（Set XML element attribute）：属性の値を書き換えます。
- **XML 要素の属性を削除**（Remove XML element attribute）：属性を消します。
- **XML 要素を挿入します**（Insert XML element）：親の要素の中に、新しい要素を足します。
- **XML 要素を削除します**（Remove XML element）：要素を消します。

## FTP

暗号化しない FTP と、SFTP、FTPS に対応しています。2.56 から古い暗号方式が外れたので、古い SFTP サーバーにはつながらないことがあります。

- **FTP 接続を開く**（Open FTP connection）：暗号化しない FTP サーバーにつなぎます。
- **Secure FTP 接続を開く**（Open secure FTP connection）：SFTP か FTPS でつなぎます。パスワードのほか、秘密キーでの認証もできます。
- **接続を閉じる**（Close connection）：接続を閉じます。
- **FTP ディレクトリの一覧表示**（List FTP directory）：今いる場所のフォルダーとファイルの一覧を取得します。
- **作業ディレクトリの変更**（Change working directory）：作業する場所を移ります。
- **FTP からファイルをダウンロード**（Download file(s) from FTP）：ファイルをダウンロードします。
- **FTP からフォルダーをダウンロード**（Download folder(s) from FTP）：フォルダーごとダウンロードします。
- **ファイルを FTP にアップロード**（Upload File(s) to FTP）：ファイルをアップロードします。
- **フォルダーを FTP にアップロード**（Upload folder(s) to FTP）：フォルダーごとアップロードします。
- **FTP ファイルを削除**（Delete FTP file）：サーバーのファイルを消します。
- **FTP ファイルの名前を変更する**（Rename FTP File）：ファイルの名前を変えます。パスを含めて指定すると、移動もできます。
- **FTP ディレクトリの作成**（Create FTP directory）：フォルダーを作ります。途中のフォルダーがなければ、それも作ります。
- **FTP ディレクトリを削除**（Delete FTP directory）：フォルダーを中身ごと消します。
- **FTP コマンドの呼び出し**（Invoke FTP command）：FTP のコマンドをそのまま送ります。
- **ディレクトリの同期**（Synchronize directories）：PC のフォルダーとサーバーのフォルダーをそろえます。片方にしかないファイルを消すかどうかも選べます。
