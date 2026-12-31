---
layout: post
title: "PAD を無料で学べる Microsoft の公式教材　日本語の5コースと、終わった資格のこと"
date: 2027-01-01 08:05:00 +0900
categories: [tips]
summary: "Microsoft Learn には、PAD を順番に学べる日本語の無料教材があります。5つのコースの中身と時間、選び方をまとめました。PAD の専門資格 PL-500 は2026年6月に終わっています。"
sources:
  - title: "Power Automate デスクトップ アプリを開始するには（Microsoft Learn トレーニング）"
    url: "https://learn.microsoft.com/ja-jp/training/paths/pad-get-started/"
  - title: "Microsoft Learn トレーニングのサポート FAQ（英語）"
    url: "https://learn.microsoft.com/en-us/training/support/faq"
  - title: "終了した認定試験（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams"
  - title: "PL-900 の学習ガイド（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/pl-900"
---

Microsoft Learn のトレーニングは、**無料で、サインインしなくても読めます**。サインインすると、どこまで進んだかの記録が残ります。PAD だけを扱う日本語のコースが5つあり、全部で約13時間です。

時間とモジュールの数は、2027年1月1日に公式の一覧で確認しました。コースの名前は、当サイトで短く言い直しています。日本語版には機械翻訳が含まれ、画面の名前がアプリと少し違うことがあります。

## 5つのコース

| 順番 | コース | 学べること | 時間 |
|---|---|---|---|
| 1 | [はじめての PAD](https://learn.microsoft.com/ja-jp/training/paths/pad-get-started/) | コンソールとデザイナー、変数、条件、ループの基本 | 67分（2モジュール） |
| 2 | [基本の作り方](https://learn.microsoft.com/ja-jp/training/paths/pad-work/) | 変数、くり返し、条件分岐、操作の記録（レコーダー）、エラー処理 | 220分（6） |
| 3 | [少し進んだ処理](https://learn.microsoft.com/ja-jp/training/paths/pad-implement-advanced-logic/) | メッセージ、文字の加工、マウスとキーボード、システム | 107分（5） |
| 4 | [いろいろなアプリを動かす](https://learn.microsoft.com/ja-jp/training/paths/pad-work-different-technologies/) | ファイル、Web、アプリの画面、Excel、メール | 257分（6） |
| 5 | [専門的な使い方](https://learn.microsoft.com/ja-jp/training/paths/pad-build-expertise/) | クラウドフローとの連携、データベース、Active Directory、スクリプト、OCR | 153分（5） |

3と4には、同じモジュールが1つ入っています。2と3にも1つ重なりがあります。

## 目的別の選び方

- **まったく初めて**：1を全部。1時間ほどで、作って動かすところまで進めます。
- **Excel の作業を減らしたい**：1のあとに、4の[Excel のモジュール](https://learn.microsoft.com/ja-jp/training/modules/pad-excel-automation/)（52分）
- **Web の入力を減らしたい**：1のあとに、4の[Web のモジュール](https://learn.microsoft.com/ja-jp/training/modules/pad-web/)（66分）
- **止まらないフローにしたい**：2の[エラー処理のモジュール](https://learn.microsoft.com/ja-jp/training/modules/pad-exception-handling/)（30分）
- **クラウドから動かしたい**：5の[クラウドフローとの連携のモジュール](https://learn.microsoft.com/ja-jp/training/modules/pad-powerautomate/)（42分）

PAD のコンソールの「例」にも、見本のフローがあります。コピーして中を見るだけでも、書き方の勉強になります。

## 読むときの注意

- **読むのは無料でも、試すのにライセンスが要る回があります。** 5の「クラウドフローとの連携」には、有料か試用版の Power Automate のライセンスと、Dataverse のある環境が必要です。5つのコースの外にある無人実行のモジュールには、有料の無人実行ライセンスが必要で、試用版はないと書かれています。
- **ゲートウェイの説明は古い内容です。** 5つのコースの外にある「クラウド フローをデスクトップ用 Power Automate のデスクトップ フローに接続する」などのモジュールに、オンプレミス データ ゲートウェイを用意する手順が残っています。デスクトップフロー用のゲートウェイは、もうサポートされていません。今は[マシンの登録]({{ '/features/pad-features-machines/' | relative_url }})を使います。
- **「初めてのデスクトップ フロー用 Power Automate を構築する」の日本語版は、2022年のままです。** これも5つのコースの外のモジュールです。用語が古いので、上の1から始めるほうが分かりやすいです。
- **開発者プランで練習環境を作る手順は、もう使えないはずです。** 理由は[開発者環境の削除の記事]({{ '/2027/01/01/developer-environment-deletion/' | relative_url }})にあります。

## 1日の講座「Automation in a Day」が新しくなった

講師と進める無料の講座の教材が、2026年11月に作り直されました。8モジュール329分から、6モジュール289分になっています。

中身も変わりました。以前は PAD が中心でしたが、今は**PAD のモジュールは1つ**で、クラウドフローと Copilot Studio が中心です。PAD の回では、CSV の注文データを読み取り、Dataverse に登録するフローを作ります。PAD を集中して学びたい人には、上の5つのコースのほうが向いています（当サイトの見方）。

教材は[オンライン ワークショップのページ](https://learn.microsoft.com/ja-jp/training/paths/robotic-process-automation-online-workshop/)で読めます。

## 資格はどうなったか

- **PL-500（Power Automate RPA Developer Associate）**：**2026年6月30日で終わりました。** もう受けられず、更新の試験もありません。取った人の記録は Microsoft Learn のプロフィールに残ります。
- **後継**：RPA を専門に扱う新しい資格は、公式ページでは見つかりませんでした。
- **PL-900（Power Platform Fundamentals）**：今受けられる試験のうち、デスクトップフローが出題範囲に入っていると確認できたのは、これだけです。12月18日からの範囲（英語版の試験）には、クラウドフローとデスクトップフローの使いどころや、AI を使ったデスクトップフローの作成と変更が書かれています。英語以外の試験は、その約8週間後に更新されると案内されています。受験は有料です。

力試しだけなら、当サイトの[練習問題200問]({{ '/quiz/' | relative_url }})も使えます。
