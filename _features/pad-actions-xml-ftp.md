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

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。押すと大きく表示できます。

## XML

場所の指定には XPath を使います。

- **ファイルから XML を読み取る**（Read XML from file）：XML ファイルを読み込みます。
  {% include shot.html file="features/xml/01-read-xml-from-file.webp" alt="「ファイルから XML を読み取る」の設定画面" w="582" h="393" %}
- **XML をファイルに書き込む**（Write XML to file）：XML をファイルに保存します。字下げで見やすく整えられます。
  {% include shot.html file="features/xml/02-write-xml-to-file.webp" alt="「XML をファイルに書き込む」の設定画面" w="582" h="503" %}
- **XPath 式を実行します**（Execute XPath expression）：XPath で条件に合う値を取り出します。
  {% include shot.html file="features/xml/03-execute-xpath-expression.webp" alt="「XPath 式を実行します」の設定画面" w="582" h="393" %}
- **XML 要素の値を取得**（Get XML element value）：要素の値を、文字、数値、日時、真偽値のどれかで取り出します。
  {% include shot.html file="features/xml/07-get-xml-element-value.webp" alt="「XML 要素の値を取得」の設定画面" w="582" h="393" %}
- **XML 要素の値を設定**（Set XML element value）：要素の値を書き換えます。
  {% include shot.html file="features/xml/08-set-xml-element-value.webp" alt="「XML 要素の値を設定」の設定画面" w="582" h="393" %}
- **XML 要素の属性を取得**（Get XML element attribute）：要素の属性の値を取り出します。
  {% include shot.html file="features/xml/04-get-xml-element-attribute.webp" alt="「XML 要素の属性を取得」の設定画面" w="582" h="429" %}
- **XML 要素の属性を設定**（Set XML element attribute）：属性の値を書き換えます。
  {% include shot.html file="features/xml/05-set-xml-element-attribute.webp" alt="「XML 要素の属性を設定」の設定画面" w="582" h="393" %}
- **XML 要素の属性を削除**（Remove XML element attribute）：属性を消します。
  {% include shot.html file="features/xml/06-remove-xml-element-attribute.webp" alt="「XML 要素の属性を削除」の設定画面" w="582" h="393" %}
- **XML 要素を挿入します**（Insert XML element）：親の要素の中に、新しい要素を足します。
  {% include shot.html file="features/xml/09-insert-xml-element.webp" alt="「XML 要素を挿入します」の設定画面" w="582" h="409" %}
- **XML 要素を削除します**（Remove XML element）：1つ以上の要素を消します。
  {% include shot.html file="features/xml/10-remove-xml-element.webp" alt="「XML 要素を削除します」の設定画面" w="582" h="393" %}

## FTP

暗号化しない FTP と、SFTP、FTPS に対応しています。2.56 から古い暗号方式が外れたので、古い SFTP サーバーにはつながらないことがあります。

- **FTP 接続を開く**（Open FTP connection）：暗号化しない FTP サーバーにつなぎます。
  {% include shot.html file="features/ftp/01-open-ftp-connection.webp" alt="「FTP 接続を開く」の設定画面" w="582" h="523" %}
- **Secure FTP 接続を開く**（Open secure FTP connection）：SFTP か FTPS でつなぎます。パスワードのほか、秘密キーでの認証もできます。
  {% include shot.html file="features/ftp/03-open-secure-ftp-connection.webp" alt="「Secure FTP 接続を開く」の設定画面" w="582" h="570" %}
- **接続を閉じる**（Close connection）：接続を閉じます。
  {% include shot.html file="features/ftp/04-close-connection.webp" alt="「接続を閉じる」の設定画面" w="582" h="393" %}
- **FTP ディレクトリの一覧表示**（List FTP directory）：今いる場所か、「パス」で指定した場所の、フォルダーとファイルの一覧を取得します。
  {% include shot.html file="features/ftp/02-list-ftp-directory.webp" alt="「FTP ディレクトリの一覧表示」の設定画面" w="582" h="393" %}
- **作業ディレクトリの変更**（Change working directory）：作業する場所を移ります。
  {% include shot.html file="features/ftp/05-change-working-directory.webp" alt="「作業ディレクトリの変更」の設定画面" w="582" h="393" %}
- **FTP からファイルをダウンロード**（Download file(s) from FTP）：ファイルをダウンロードします。同じ名前のファイルがあると、既定では上書きされて元に戻せません。ダウンロードしない、別の名前で保存する、も選べます。
  {% include shot.html file="features/ftp/06-download-files-from-ftp.webp" alt="「FTP からファイルをダウンロード」の設定画面" w="582" h="440" %}
- **FTP からフォルダーをダウンロード**（Download folder(s) from FTP）：フォルダーごとダウンロードします。
  {% include shot.html file="features/ftp/07-download-folders-from-ftp.webp" alt="「FTP からフォルダーをダウンロード」の設定画面" w="582" h="393" %}
- **ファイルを FTP にアップロード**（Upload File(s) to FTP）：ファイルをアップロードします。こちらも、同じ名前のファイルは既定で上書きされます。
  {% include shot.html file="features/ftp/08-upload-files-to-ftp.webp" alt="「ファイルを FTP にアップロード」の設定画面" w="582" h="440" %}
- **フォルダーを FTP にアップロード**（Upload folder(s) to FTP）：フォルダーごとアップロードします。送るフォルダーは、サーバーの今の場所にまだないものにします。
  {% include shot.html file="features/ftp/09-upload-folders-to-ftp.webp" alt="「フォルダーを FTP にアップロード」の設定画面" w="582" h="393" %}
- **FTP ファイルを削除**（Delete FTP file）：サーバーのファイルを消します。
  {% include shot.html file="features/ftp/10-delete-ftp-file.webp" alt="「FTP ファイルを削除」の設定画面" w="582" h="393" %}
- **FTP ファイルの名前を変更する**（Rename FTP File）：ファイルの名前を変えます。パスを含めて指定すると、移動もできます。
  {% include shot.html file="features/ftp/11-rename-ftp-file.webp" alt="「FTP ファイルの名前を変更する」の設定画面" w="582" h="393" %}
- **FTP ディレクトリの作成**（Create FTP directory）：フォルダーを作ります。途中のフォルダーがなければ、それも作ります。
  {% include shot.html file="features/ftp/12-create-ftp-directory.webp" alt="「FTP ディレクトリの作成」の設定画面" w="582" h="393" %}
- **FTP ディレクトリを削除**（Delete FTP directory）：フォルダーを中身ごと消します。
  {% include shot.html file="features/ftp/13-delete-ftp-directory.webp" alt="「FTP ディレクトリを削除」の設定画面" w="582" h="393" %}
- **FTP コマンドの呼び出し**（Invoke FTP command）：FTP のコマンドをそのまま送ります。
  {% include shot.html file="features/ftp/14-invoke-ftp-command.webp" alt="「FTP コマンドの呼び出し」の設定画面" w="582" h="393" %}
- **ディレクトリの同期**（Synchronize directories）：PC のフォルダーとサーバーのフォルダーをそろえます。どちらに合わせるかは「同期の方向」で選び、既定はサーバーから PC です。「ソースが存在しない場合は削除」をオンにすると、同期元にないファイルやフォルダーが同期先から消えます。既定はオフです。
  {% include shot.html file="features/ftp/15-synchronize-directories.webp" alt="「ディレクトリの同期」の設定画面" w="582" h="711" %}
