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

最初に「起動」のアクションでブラウザーを開き、できたブラウザーの変数をあとのアクションに渡します。操作の方法は、Power Automate の拡張機能（既定）と WebDriver の2つです。選んだほうが PC に入っている必要があります（準備のしかたは[インストールの記事]({{ '/features/pad-features-install/' | relative_url }})にあります）。WebDriver は Internet Explorer では使えず、つなげるのはフローが起動したブラウザーだけです。

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。押すと大きく表示できます。

「試した設定」と「結果」は、2026年12月25日に、バージョン 2612（11.2612.152.0）で実際に動かした記録です。主な設定だけを書いています。書いてある設定で動いたことを示すもので、ほかの選択肢は、ほとんど試していません。値は試験用で、文字の値には、ファイルから変数に読み込んで渡したものもあります。この記録がないアクションは、確認が済んでいないだけで、動かないという意味ではありません。

## ブラウザーを開く・閉じる・移動する

- **新しい Microsoft Edge を起動**（Launch new Microsoft Edge）：Edge を開くか、開いている Edge に接続します。
  <span class="tested"><b>試した設定：</b>新しいインスタンス（既定）、`https://example.com/`、ブラウザー拡張機能で操作（既定）</span>
  <span class="tested"><b>結果：</b>Edge が開き、ブラウザーの変数ができた。</span>
  {% include shot.html file="features/browser-automation/06-launch-new-microsoft-edge.webp" alt="「新しい Microsoft Edge を起動」の設定画面" w="582" h="471" %}
- **新しい Chrome を起動する**（Launch new Chrome）：Chrome を開くか、開いている Chrome に接続します。
  {% include shot.html file="features/browser-automation/05-launch-new-chrome.webp" alt="「新しい Chrome を起動する」の設定画面" w="582" h="471" %}
- **新しい Firefox を起動する**（Launch new Firefox）：Firefox を開くか、開いている Firefox に接続します。
  {% include shot.html file="features/browser-automation/04-launch-new-firefox.webp" alt="「新しい Firefox を起動する」の設定画面" w="582" h="471" %}
- **新しい Internet Explorer を起動**（Launch new Internet Explorer）：Internet Explorer か、内蔵の「オートメーション ブラウザー」を開きます。オートメーション ブラウザーは廃止予定です。公式は2026年3月に、12〜18か月後の版で取り除く予定と案内しました（時期は変わることがあります）。取り除かれると、使っているフローは動かなくなります。新しいフローでは使わず、今あるフローも Edge（IE モード）などに移します。
  <span class="tested"><b>試した設定：</b>オートメーション ブラウザー（既定は「新しい Internet Explorer を起動」）、`https://example.com/`</span>
  <span class="tested"><b>結果：</b>PAD の専用ブラウザーで開き、ブラウザーの変数ができた。フローの行には警告の印が付いた。</span>
  {% include shot.html file="features/browser-automation/03-launch-new-internet-explorer.webp" alt="「新しい Internet Explorer を起動」の設定画面" w="582" h="423" %}
- **新しいタブを作成**（Create new tab）：開いているブラウザーに、指定した URL のタブを足します。Edge、Chrome、Firefox で使えます。新しいタブは別の変数に入るので、そのタブを操作するときは新しい変数を使います。
  <span class="tested"><b>試した設定：</b>`https://example.com/`</span>
  <span class="tested"><b>結果：</b>新しいタブの変数ができた。</span>
  {% include shot.html file="features/browser-automation/07-create-new-tab.webp" alt="「新しいタブを作成」の設定画面" w="582" h="394" %}
- **Web ページに移動**（Go to web page）：指定した URL へ移動します。戻る、進む、再読み込みもできます。
  <span class="tested"><b>試した設定：</b>URL に移動（既定）、`https://example.com/`</span>
  <span class="tested"><b>結果：</b>エラーなく終わった。</span>
  {% include shot.html file="features/browser-automation/08-go-to-web-page.webp" alt="「Web ページに移動」の設定画面" w="582" h="393" %}
- **Web ブラウザーを閉じる**（Close web browser）：ブラウザーを閉じます。
  <span class="tested"><b>試した設定：</b>タブが2つあるうちの1つを指定</span>
  <span class="tested"><b>結果：</b>指定したタブだけが閉じ、ウィンドウは残った。</span>
  {% include shot.html file="features/browser-automation/13-close-web-browser.webp" alt="「Web ブラウザーを閉じる」の設定画面" w="582" h="393" %}

## ページを操作する

- **Web ページのリンクをクリック**（Click link on web page）：リンクなどの部品をクリックします。右クリックやダブルクリック、実際のマウスを使ったクリックも選べます。
  {% include shot.html file="features/browser-automation/09-click-link-on-web-page.webp" alt="「Web ページのリンクをクリック」の設定画面" w="582" h="393" %}
- **Web ページのダウンロード リンクをクリック**（Click download link on web page）：リンクを押してファイルを保存します。サポートが終わった Internet Explorer でしか動かないので、今は HTTP のアクションを使います。
  {% include shot.html file="features/browser-automation/10-click-download-link-on-web-page.webp" alt="「Web ページのダウンロード リンクをクリック」の設定画面" w="582" h="393" %}
- **Web ページのボタンを押します**（Press button on web page）：ボタンを押します。
  {% include shot.html file="features/browser-automation-web-form-filling/06-press-button-on-web-page.webp" alt="「Web ページのボタンを押します」の設定画面" w="582" h="393" %}
- **Web ページ内のテキスト フィールドに入力する**（Populate text field on web page）：入力欄に文字を入れます。1文字ずつ打つように入れる設定が既定です。
  {% include shot.html file="features/browser-automation-web-form-filling/02-populate-text-field-on-web-page.webp" alt="「Web ページ内のテキスト フィールドに入力する」の設定画面" w="582" h="481" %}
- **Web ページ上のテキスト フィールドをフォーカス**（Focus text field on web page）：入力欄にカーソルを置き、見える位置まで画面を動かします。
  {% include shot.html file="features/browser-automation-web-form-filling/01-focus-text-field-on-web-page.webp" alt="「Web ページ上のテキスト フィールドをフォーカス」の設定画面" w="582" h="393" %}
- **Web ページのチェック ボックスの状態を設定します**（Set check box state on web page）：チェックを付けるか外します。
  {% include shot.html file="features/browser-automation-web-form-filling/03-set-check-box-state-on-web-page.webp" alt="「Web ページのチェック ボックスの状態を設定します」の設定画面" w="582" h="393" %}
- **Web ページのラジオ ボタンを選択します**（Select radio button on web page）：ラジオボタンを選びます。
  {% include shot.html file="features/browser-automation-web-form-filling/04-select-radio-button-on-web-page.webp" alt="「Web ページのラジオ ボタンを選択します」の設定画面" w="582" h="393" %}
- **Web ページでドロップ ダウン リストの値を設定します**（Set drop-down list value on web page）：一覧から名前か番号で項目を選びます。
  {% include shot.html file="features/browser-automation-web-form-filling/05-set-drop-down-list-value-on-web-page.webp" alt="「Web ページでドロップ ダウン リストの値を設定します」の設定画面" w="582" h="393" %}
- **Web ページの要素にマウスをポイント**（Hover mouse over element on web page）：部品の上にマウスを乗せます。
  {% include shot.html file="features/browser-automation/12-hover-mouse-over-element-on-web-page.webp" alt="「Web ページの要素にマウスをポイント」の設定画面" w="582" h="393" %}
- **Web ページで JavaScript 関数を実行**（Run JavaScript function on web page）：ページの中で JavaScript の関数を動かし、戻り値を受け取ります。Firefox では使えません。会社のポリシーなどでブラウザーの開発者ツールが無効にされている場合も動きません。
  {% include shot.html file="features/browser-automation/11-run-javascript-function-on-web-page.webp" alt="「Web ページで JavaScript 関数を実行」の設定画面" w="582" h="398" %}

## ページを読み取る・待つ

- **Web ページからデータを抽出する**（Extract data from web page）：値、リスト、表を取り出し、変数か Excel に入れます。ページ送りをたどって、複数ページ分をまとめて取ることもできます。
  {% include shot.html file="features/browser-automation-web-data-extraction/01-extract-data-from-web-page.webp" alt="「Web ページからデータを抽出する」の設定画面" w="582" h="408" %}
- **Web ページ上の詳細を取得します**（Get details of web page）：タイトル、本文、ソース、今の URL などを取得します。
  <span class="tested"><b>試した設定：</b>Web ページのタイトル</span>
  <span class="tested"><b>結果：</b>`Example Domain` が返った。</span>
  {% include shot.html file="features/browser-automation-web-data-extraction/02-get-details-of-web-page.webp" alt="「Web ページ上の詳細を取得します」の設定画面" w="582" h="393" %}
- **Web ページ上の要素の詳細を取得します**（Get details of element on web page）：部品の文字や属性の値を取得します。
  {% include shot.html file="features/browser-automation-web-data-extraction/03-get-details-of-element-on-web-page.webp" alt="「Web ページ上の要素の詳細を取得します」の設定画面" w="582" h="393" %}
- **Web ページのスクリーンショットを取得します**（Take screenshot of web page）：ページ全体か1つの部品を画像にして、クリップボード（既定）かファイルに保存します。
  <span class="tested"><b>試した設定：</b>Web ページ全体（既定）、クリップボード（既定）</span>
  <span class="tested"><b>結果：</b>エラーなく終わった。画像の中身は見ていない。</span>
  {% include shot.html file="features/browser-automation-web-data-extraction/04-take-screenshot-of-web-page.webp" alt="「Web ページのスクリーンショットを取得します」の設定画面" w="582" h="393" %}
- **Web ページに次が含まれる場合**（If web page contains）：文字や部品があるかどうかで処理を分けます。
  <span class="tested"><b>試した設定：</b>テキストを含む、`Example Domain`</span>
  <span class="tested"><b>結果：</b>条件に合わないと判定された。この文字はページのタイトルで、本文には見当たらなかったためと思われる。条件に合う場合は試していない。</span>
  {% include shot.html file="features/browser-automation/01-if-web-page-contains.webp" alt="「Web ページに次が含まれる場合」の設定画面" w="582" h="395" %}
- **Web ページのコンテンツを待機**（Wait for web page content）：文字や部品が現れるか消えるまで待ちます。
  <span class="tested"><b>試した設定：</b>次のテキストを含む、本文にある `documentation`、タイムアウト エラーはオフ（既定）</span>
  <span class="tested"><b>結果：</b>文字が見つかり、次へ進んだ。本文に見当たらない文字では、80秒以上待っても終わらなかった（既定では時間の上限がない）。</span>
  {% include shot.html file="features/browser-automation/02-wait-for-web-page-content.webp" alt="「Web ページのコンテンツを待機」の設定画面" w="582" h="442" %}

## HTTP

ブラウザーを使わずに、Web 上のデータや API をやり取りします。NTLM 認証には対応していません。

- **Web からダウンロードします**（Download from web）：URL からファイルや文字を取得します。
  <span class="tested"><b>試した設定：</b>`https://example.com/`、GET（既定）、テキストを変数に入れる（既定）</span>
  <span class="tested"><b>結果：</b>`<!doctype html>` で始まるページの内容が返った。</span>
  {% include shot.html file="features/http/02-download-from-web.webp" alt="「Web からダウンロードします」の設定画面" w="582" h="417" %}
- **Web サービスを呼び出します**（Invoke web service）：REST などの API を呼び出します。GET や POST などのメソッド、ヘッダー、本文を指定でき、POST と PUT ではファイルの添付もできます。応答と状態コードが返ります。既定では、相手がエラーの応答を返してもアクションは成功として進みます。止めたいときは「エラー状態で失敗します」をオンにするか、状態コードで分岐します。
  <span class="tested"><b>試した設定：</b>`https://example.com/`、GET（既定）</span>
  <span class="tested"><b>結果：</b>状態コード 200 と、ページの内容、応答のヘッダーが返った。</span>
  {% include shot.html file="features/http/03-invoke-web-service.webp" alt="「Web サービスを呼び出します」の設定画面" w="582" h="689" %}
- **SOAP Web サービスを呼び出す**（Invoke SOAP web service）：SOAP 形式の Web サービスを呼び出します。WSDL から要求の本文を組み立てる画面があります。
  {% include shot.html file="features/http/01-invoke-soap-web-service.webp" alt="「SOAP Web サービスを呼び出す」の設定画面" w="582" h="549" %}

## 公式リファレンスにまだ載っていないアクション

{% include plan-line.html plan="unclear" text="公式の一覧にまだ載っていないため、料金の条件を確かめられていません。" %}

- **Web コントロールを取得**（Get web control）：実行時の値で対象が変わる Web 要素を変数に入れます。2606 で追加されました。
  {% include shot.html file="features/browser-automation-web-data-extraction/05-get-web-control.webp" alt="「Web コントロールを取得」の設定画面" w="620" h="295" %}

## 関連するレシピ

- [Web ページの表示を待ってから操作する]({{ '/recipes/web-wait-load/' | relative_url }})
- [Excel の一覧を Web の入力フォームに1件ずつ入れる]({{ '/recipes/web-form-from-excel/' | relative_url }})
- [Web ページの表を Excel に書き出す]({{ '/recipes/web-table-to-excel/' | relative_url }})
- [パスワードをフローに書かずに Web にサインインする]({{ '/recipes/web-login/' | relative_url }})
- [すでに開いているブラウザーのタブを操作する]({{ '/recipes/web-attach-tab/' | relative_url }})
- [Web からファイルをダウンロードして決まった場所に保存する]({{ '/recipes/web-download-file/' | relative_url }})
- [Web API を呼び出して JSON から値を取り出す]({{ '/recipes/web-api-json/' | relative_url }})

## 関連するエラー

- [セレクターを含む要素が見つかりません]({{ '/errors/web-element-not-found/' | relative_url }})
- [Web ページのリンクやボタンを押せない]({{ '/errors/web-click-failed/' | relative_url }})
- [ブラウザーを制御することができませんでした]({{ '/errors/browser-control-failed/' | relative_url }})
- [ブラウザーとの通信が失敗しました（拡張機能のエラー）]({{ '/errors/browser-extension/' | relative_url }})
- [ドロップダウンを選べない、Web のデータを抽出できない]({{ '/errors/web-dropdown-extract/' | relative_url }})
- [Web サービスを呼び出すことができませんでした]({{ '/errors/web-service-failed/' | relative_url }})
- [ブラウザーと Web のエラーをすべて見る]({{ '/errors/#web' | relative_url }})
