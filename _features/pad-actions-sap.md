---
layout: post
title: "PADのアクション一覧　SAP 自動化"
date: 2026-12-24 11:58:00 +0900
group: actions
categories: [features]
summary: "SAP GUI へのログイン、トランザクションの開始、画面の入力とクリックをするアクション11個を紹介します。"
sources:
  - title: "SAP 自動化のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/sap"
---

SAP GUI 7.50 以降が必要です。動かないときは、[SAP GUI のスクリプトを有効にする公式の手順](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/sap-gui-scripting-configuration)を確かめてください。画面の部品は、SAP が付けている ID で指定します。ID がわからないときは、アクションの設定画面から SAP の画面の部品を指して取り込めます。1つの SAP システムで同時に開けるセッションは6つまでです。

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。押すと大きく表示できます。

## つなぐ・閉じる

- **SAP を起動**（Launch SAP）：SAP GUI を開いてログインします。手動のログインとシングルサインオンに対応しています。すでに同じユーザーでログインしていると、既定ではこのアクションのログインのほうが終わります。「複数のログオン オプション」で変えられます。
  {% include shot.html file="features/sap-automation/01-launch-sap.webp" alt="「SAP を起動」の設定画面" w="582" h="606" %}
- **アタッチする**（Attach）：開いている SAP のウィンドウをつかみます。
  {% include shot.html file="features/sap-automation-advanced/01-attach-to-running-sap.webp" alt="「アタッチする」の設定画面" w="582" h="393" %}
- **新しい SAP セッションを作成**（Create new SAP session）：同じシステムでセッションをもう1つ開きます。
  {% include shot.html file="features/sap-automation/02-create-new-sap-session.webp" alt="「新しい SAP セッションを作成」の設定画面" w="582" h="393" %}
- **SAP 接続を閉じる**（Close SAP connection）：接続を閉じ、つながっているウィンドウも終わらせます。
  {% include shot.html file="features/sap-automation/07-close-sap-connection.webp" alt="「SAP 接続を閉じる」の設定画面" w="582" h="393" %}

## 移動する

- **SAP トランザクションを開始**（Start SAP transaction）：トランザクションコードを指定して画面を開きます。
  {% include shot.html file="features/sap-automation/05-start-sap-transaction.webp" alt="「SAP トランザクションを開始」の設定画面" w="582" h="393" %}
- **SAP トランザクションを終了する**（End SAP transaction）：今のトランザクションを終えて、最初のメニューに戻ります。
  {% include shot.html file="features/sap-automation/06-end-sap-transaction.webp" alt="「SAP トランザクションを終了する」の設定画面" w="582" h="393" %}
- **SAP メニュー項目を選択**（Select SAP menu item）：メニューの項目を選びます。名前は SAP の表示言語とぴったり合わせます。
  {% include shot.html file="features/sap-automation/04-select-sap-menu-item.webp" alt="「SAP メニュー項目を選択」の設定画面" w="582" h="393" %}
- **SAP のナビゲーション項目を選択する**（Select SAP navigation item）：アプリケーションツールバーの項目を選びます。
  {% include shot.html file="features/sap-automation/03-select-sap-navigation-item.webp" alt="「SAP のナビゲーション項目を選択する」の設定画面" w="582" h="393" %}

## 画面の部品を使う

- **SAP UI 要素をクリックする**（Click SAP UI element）：ボタン、チェックボックス、一覧、表のセルなどをクリックします。
  {% include shot.html file="features/sap-automation/08-click-sap-ui-element.webp" alt="「SAP UI 要素をクリックする」の設定画面" w="582" h="393" %}
- **SAP テキスト フィールド要素に入力する**（Populate SAP text field in element）：入力欄に文字を入れます。
  {% include shot.html file="features/sap-automation/10-populate-sap-text-field-element.webp" alt="「SAP テキスト フィールド要素に入力する」の設定画面" w="582" h="427" %}
- **SAP UI 要素の詳細を取得する**（Get details of SAP UI element）：部品の文字や属性の値を取得します。
  {% include shot.html file="features/sap-automation/09-get-details-of-sap-ui-element.webp" alt="「SAP UI 要素の詳細を取得する」の設定画面" w="582" h="416" %}

SAP の内蔵ブラウザーで開く画面（Web Dynpro）は、これらのアクションでも、UI オートメーションやブラウザー自動化のアクションでも操作できません。公式では、そのページを普通のブラウザーで直接開いて[ブラウザー自動化]({{ '/features/pad-actions-browser-http/' | relative_url }})のアクションを使う方法が案内されています。
