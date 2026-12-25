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

SAP GUI 7.50 以降が必要です。動かないときは、[SAP GUI のスクリプトを有効にする公式の手順](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/sap-gui-scripting-configuration)を確かめてください。画面の部品は、SAP が付けている ID で指定します。1つの SAP システムで同時に開けるセッションは6つまでです。

## つなぐ・閉じる

- **SAP を起動**（Launch SAP）：SAP GUI を開いてログインします。手動のログインとシングルサインオンに対応しています。
- **アタッチする**（Attach）：開いている SAP のウィンドウをつかみます。
- **新しい SAP セッションを作成**（Create new SAP session）：同じシステムでセッションをもう1つ開きます。
- **SAP 接続を閉じる**（Close SAP connection）：接続を閉じ、つながっているウィンドウも終わらせます。

## 移動する

- **SAP トランザクションを開始**（Start SAP transaction）：トランザクションコードを指定して画面を開きます。
- **SAP トランザクションを終了する**（End SAP transaction）：今のトランザクションを終えて、最初のメニューに戻ります。
- **SAP メニュー項目を選択**（Select SAP menu item）：メニューの項目を選びます。名前は SAP の表示言語とぴったり合わせます。
- **SAP のナビゲーション項目を選択する**（Select SAP navigation item）：アプリケーションツールバーの項目を選びます。

## 画面の部品を使う

- **SAP UI 要素をクリックする**（Click SAP UI element）：ボタン、チェックボックス、一覧、表のセルなどをクリックします。
- **SAP テキスト フィールド要素に入力する**（Populate SAP text field in element）：入力欄に文字を入れます。
- **SAP UI 要素の詳細を取得する**（Get details of SAP UI element）：部品の文字や属性の値を取得します。

SAP の内蔵ブラウザーで開く画面（Web Dynpro）は、これらのアクションでも、UI オートメーションやブラウザー自動化のアクションでも操作できません。公式では、そのページを普通のブラウザーで直接開いて[ブラウザー自動化]({{ '/features/pad-actions-browser-http/' | relative_url }})のアクションを使う方法が案内されています。
