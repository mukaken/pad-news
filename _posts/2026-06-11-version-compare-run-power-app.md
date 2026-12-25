---
layout: post
title: "公式ブログの6月の更新　PAD のバージョン比較と、フローから Power Apps を開くアクション"
date: 2026-06-11 09:00:00 +0900
categories: [blog]
summary: "Power Platform の2026年6月の更新記事から、PAD の2つの機能を紹介します。アプリからフローのサブフローを呼び出すときの決まりも、公式ドキュメントから補いました。"
sources:
  - title: "What's new in Power Platform: June 2026 feature update（Microsoft Power Platform Blog・英語、2026年6月11日）"
    url: "https://www.microsoft.com/en-us/power-platform/blog/2026/06/11/whats-new-in-power-platform-june-2026-feature-update/"
  - title: "Version control in Power Automate for desktop（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/version-control"
  - title: "Power Platform actions reference（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/power-platform"
---

*日付は元の記事の公開日です。この記事は2026年12月25日にまとめました。*

6月の更新記事では、PAD の機能が2つ紹介されました。どちらも [2605]({{ '/2026/05/13/pad-2605-release/' | relative_url }}) で加わったものです。

## バージョンの比較

フローの2つのバージョンを左右に並べて、どこが変わったかを見比べられます。比べられるのは、サブフロー、アクション、変数、UI 要素、画像です。比較の画面の中で検索もできます。デザイナーの「バージョン履歴」で、比べたい2つの版のメニューからそれぞれ「このバージョンを比較する」を選ぶと、比較の画面が開きます。環境とフローが v2 スキーマを使っていることが条件です。

公式ドキュメントには、次の決まりも書かれています。

- 保存していない変更があるバージョンは比べられません。
- 比較の画面を開いている間、デザイナーは見るだけになります。
- 古いバージョンは **12か月**で自動的に消えます。最新の公開版だけは残ります。
- 保存できるバージョンの数に上限はありません。

長く残しておきたい版は、[2606]({{ '/2026/06/23/pad-2606-release/' | relative_url }}) で加わった「コピーとして保存」で、別のフローにしておく方法があります。

## Power App を実行するアクション

デスクトップフローから Power Apps のアプリを開き、値をやり取りできるアクションです。入力画面をアプリで作り、裏側の作業を PAD に任せる、という使い方ができます。

- フローからアプリに値を渡せます。
- アプリの結果をフローに戻せます。
- アプリのボタンなどから、フローの中のサブフローを呼び出せます。

作るときは、次の点に気をつけてください。

- **バージョン**：PAD 2.68 以降と、Microsoft Edge WebView2 ランタイムが必要です。
- **呼び出すサブフロー**：ローカルサブフローとして作ります。名前は英字で始め、**日本語と空白は使えません**。
- **一度に1つ**：前の呼び出しが終わってから、次を呼び出します。
- **戻り値は文字列**：数値や真偽値として使うときは、アプリの側で型を変えます。
- **アクションの終わり**：利用者がアプリの画面を閉じるか、フローを止めたときに終わります。

ブログの時点ではプレビューでしたが、[2608]({{ '/2026/08/19/pad-2608-release/' | relative_url }}) のリリースノートで一般提供とされました。有人実行向けの機能です。

## どちらから試すか

ここは当サイトの見方です。バージョンの比較は、作り方を変えずに今日から役に立ちます。チームでフローを直しているなら、公開する前に1つ前の版と比べる手順を入れておくと、直し忘れや余計な変更に気づきやすくなります。
