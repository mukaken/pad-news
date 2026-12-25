---
layout: post
title: "PADのアクション一覧　ブラウザー自動化と HTTP"
date: 2026-12-24 11:47:00 +0900
group: actions
categories: [features]
summary: "Web ページを開く、入力する、読み取るアクション23個と、API の呼び出しやダウンロードをするアクション3個を紹介します。"
sources:
  - title: "ブラウザー自動化のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/webautomation"
  - title: "HTTPのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/web"
  - title: "拡張機能の Manifest V3 への移行（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/manifest"
---

最初に「起動」のアクションでブラウザーを開き、できたブラウザーの変数をあとのアクションに渡します。操作の方法は、Power Automate の拡張機能（既定）と WebDriver の2つです。WebDriver は Internet Explorer では使えず、つなげるのはフローが起動したブラウザーだけです。

## ブラウザーを開く・閉じる・移動する

- **新しい Microsoft Edge を起動**（Launch new Microsoft Edge）：Edge を開くか、開いている Edge に接続します。
- **新しい Chrome を起動する**（Launch new Chrome）：Chrome を開くか、開いている Chrome に接続します。
- **新しい Firefox を起動する**（Launch new Firefox）：Firefox を開くか、開いている Firefox に接続します。
- **新しい Internet Explorer を起動**（Launch new Internet Explorer）：Internet Explorer か、内蔵の「オートメーション ブラウザー」を開きます。オートメーション ブラウザーは12〜18か月かけて取り除かれる予定なので、新しく作るなら Edge が無難です。
- **新しいタブを作成**（Create new tab）：開いているブラウザーに、指定した URL のタブを足します。
- **Web ページに移動**（Go to web page）：指定した URL へ移動します。戻る、進む、再読み込みもできます。
- **Web ブラウザーを閉じる**（Close web browser）：ブラウザーを閉じます。

## ページを操作する

- **Web ページのリンクをクリック**（Click link on web page）：リンクなどの部品をクリックします。右クリックやダブルクリック、実際のマウスを使ったクリックも選べます。
- **Web ページのダウンロード リンクをクリック**（Click download link on web page）：リンクを押してファイルを保存します。サポートが終わった Internet Explorer でしか動かないので、今は HTTP のアクションを使います。
- **Web ページのボタンを押します**（Press button on web page）：ボタンを押します。
- **Web ページ内のテキスト フィールドに入力する**（Populate text field on web page）：入力欄に文字を入れます。1文字ずつ打つように入れる設定が既定です。
- **Web ページ上のテキスト フィールドをフォーカス**（Focus text field on web page）：入力欄にカーソルを置き、見える位置まで画面を動かします。
- **Web ページのチェック ボックスの状態を設定します**（Set check box state on web page）：チェックを付けるか外します。
- **Web ページのラジオ ボタンを選択します**（Select radio button on web page）：ラジオボタンを選びます。
- **Web ページでドロップ ダウン リストの値を設定します**（Set drop-down list value on web page）：一覧から名前か番号で項目を選びます。
- **Web ページの要素にマウスをポイント**（Hover mouse over element on web page）：部品の上にマウスを乗せます。
- **Web ページで JavaScript 関数を実行**（Run JavaScript function on web page）：ページの中で JavaScript の関数を動かし、戻り値を受け取ります。Firefox では使えません。

## ページを読み取る・待つ

- **Web ページからデータを抽出する**（Extract data from web page）：値、リスト、表を取り出し、変数か Excel に入れます。ページ送りをたどって、複数ページ分をまとめて取ることもできます。
- **Web ページ上の詳細を取得します**（Get details of web page）：タイトル、本文、ソース、今の URL などを取得します。
- **Web ページ上の要素の詳細を取得します**（Get details of element on web page）：部品の文字や属性の値を取得します。
- **Web ページのスクリーンショットを取得します**（Take screenshot of web page）：ページ全体か1つの部品を画像にします。
- **Web ページに次が含まれる場合**（If web page contains）：文字や部品があるかどうかで処理を分けます。
- **Web ページのコンテンツを待機**（Wait for web page content）：文字や部品が現れるか消えるまで待ちます。

## HTTP

ブラウザーを使わずに、Web 上のデータや API をやり取りします。NTLM 認証には対応していません。

- **Web からダウンロードします**（Download from web）：URL からファイルや文字を取得します。
- **Web サービスを呼び出します**（Invoke web service）：REST などの API を呼び出します。GET や POST などのメソッド、ヘッダー、本文を指定でき、POST と PUT ではファイルの添付もできます。応答と状態コードが返ります。
- **SOAP Web サービスを呼び出す**（Invoke SOAP web service）：SOAP 形式の Web サービスを呼び出します。WSDL から要求の本文を組み立てる画面があります。

## 公式リファレンスにまだ載っていないアクション

- **Web コントロールを取得**（Get web control）：実行時の値で対象が変わる Web 要素を変数に入れます。2606 で追加されました。
