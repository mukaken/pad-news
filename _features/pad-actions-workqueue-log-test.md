---
layout: post
title: "PADのアクション一覧　作業キュー・ログ・テスト"
date: 2026-12-24 11:59:00 +0900
group: actions
categories: [features]
summary: "処理待ちのデータを順にさばく作業キュー、実行ログへの書き込み、フローのテストに使うアクション11個を紹介します。"
sources:
  - title: "作業キューのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/workqueues"
  - title: "ログのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/logging"
  - title: "テストのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/testing"
---

大量の処理を確実に回すためのグループです。

## 作業キュー（Work queues）

プレミアムの機能です。先に Power Automate ポータルで作業キューを作っておきます。

- **作業キュー項目を処理する**（Process work queue items）：キューから項目を1つずつ取り出し、なくなるまで中のアクションをくり返します。
- **作業キュー項目を更新する**（Update work queue item）：処理した項目を、処理済みやエラーの状態に変えます。
- **作業キュー項目を追加する**（Add work queue item）：項目を1つ足します。優先度と期限も付けられます。
- **複数の作業キュー項目を追加する**（Add multiple work queue items）：データテーブルから、項目をまとめて足します。
- **遅延した項目を再キューする**（Requeue item with delay）：処理中の項目を、指定した日時まで保留にしてキューに戻します。
- **作業キュー項目の処理中のメモを更新する**（Update work queue item processing notes）：状態を変えずに、処理のメモだけを書き換えます。
- **フィルターで作業キュー項目を取得する**（Get work queue items by filter）：FetchXML の条件に合う項目を一覧で取得します。

## ログ（Logging）

日本語版のアプリでは、グループ名が「ログイン中」と表示されます。サインインとは関係なく、ログを記録するグループです。

- **ログ メッセージ**（Log message）：実行の詳細に、情報、警告、エラーのどれかの印を付けたメッセージを残します。長さは128文字までです。プレミアムの機能で、デザイナーからの実行では送られません。

## テスト（Testing）

テストケースの中で使います。プレミアムのライセンスが必要です。

- **デスクトップ フローをテストする**（Test a desktop flow）：フローを実行し、出力変数を受け取ります。
- **デスクトップ フローのサブフローをテストする**（Test a subflow of a desktop flow）：フローの中の1つのサブフローだけを実行します。グローバルサブフローには 2610 で対応したとリリースノートにあります。
- **アサート**（Assert）：結果が期待どおりかを式で確かめ、違うときはメッセージを出してテストを失敗にします。

作業キューの仕組みは[作業キューと監視の記事]({{ '/features/pad-features-work-queue-monitor/' | relative_url }})、テストケースの作り方は[デバッグとテストの記事]({{ '/features/pad-features-debug-test/' | relative_url }})で紹介しています。
