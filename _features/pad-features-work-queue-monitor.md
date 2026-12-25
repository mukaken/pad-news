---
layout: post
title: "PADの機能一覧　作業キューと実行の監視"
date: 2026-12-24 11:37:00 +0900
group: functions
categories: [features]
summary: "処理するデータを順にさばく作業キューの仕組みと、実行の状況、失敗、待ち行列を見る画面をまとめました。"
sources:
  - title: "作業キューの概要（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/work-queues"
  - title: "作業キューの管理（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/work-queues-manage"
  - title: "データの一括取り込み（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/work-queues-bulk-import"
  - title: "作業キューの処理（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/work-queues-process"
  - title: "作業キューの起動（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/work-queues-trigger"
  - title: "作業キューの制限（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/work-queues-known-limitations"
  - title: "デスクトップフローの活動状況（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/desktop-flow-activity"
  - title: "実行の監視（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/monitor-desktop-flow-runs"
  - title: "実行の詳細（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/monitor-run-details"
  - title: "実行待ちの管理（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/monitor-desktop-flow-queues"
  - title: "ログの設定（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/configure-desktop-flow-logs"
  - title: "実行履歴の削除（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/delete-desktop-flow-run-history"
---

どちらも Power Automate ポータルで使う機能です。

## 作業キュー

処理したいデータを「1件ずつの項目」としてためておき、順にさばく仕組みです。請求書を100件処理するとき、100件を項目として入れておけば、途中で止まっても残りから続けられます。複数のロボットで分けることも、人が確認することもできます。

- **優先度と期限**：急ぐものから先に処理します。
- **状態**：待機中、処理中、保留、処理済み、エラーなどが付きます。
- **自動の再試行**：システム側のエラーなら、自動でやり直せます。
- **一意のキー**：同じデータが二重に入るのを防ぎます。
- **入力の検証**：JSON か XSD の形に合わないデータを断れます。
- **SLA**：決めた時間に間に合わない項目を見つけます。

### データを入れる方法

- デスクトップフローのアクション
- クラウドフロー
- Excel や CSV からの取り込み
- Power Automate ポータルでの手入力
- Power Platform のデータフロー

### 処理を始めるきっかけ

手動、イベント、スケジュール、すぐに実行、画面の操作から選びます。

### 制限

- 1つのキューから項目を取り出す操作は、同時に5つまでがすすめられています。
- 1秒に何件もさばくような使い方には向きません。

アクションは[作業キューのアクション一覧]({{ '/features/pad-actions-workqueue-log-test/' | relative_url }})にあります。

## 実行の監視

- **デスクトップフローの活動状況**：最近の実行、エラー、マシン、実行中のフローをグラフで見られます。Power BI のひな形も用意されています。
- **デスクトップフローの実行**：実行の一覧です。状態、時間、呼び出したクラウドフローがわかります。
- **実行の詳細**：アクションごとの成否と時間、フローに渡した値と返ってきた値を見られます。
- **実行待ちの列**：待っている実行の順番を見て、優先度を変える、先頭に移す、呼び出し元のクラウドフローごと取り消す、といった操作ができます。

## ログの形式

- **V1**：以前からの形式で、既定です。
- **V2**：大量のログに向いた形式です。1回の実行で約1,000万のアクションまで残せるとされ、保存する期間も決められます。実行の途中の様子も、ほぼリアルタイムで見られます。使えるのは、クラウドフローから動かした実行だけです。

管理者は、ログを残す、失敗したときだけ残す、残さない、を環境ごとに選べます。
