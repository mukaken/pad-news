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

どちらも Power Automate ポータルで使う機能です。どちらにもプレミアムのライセンスが必要です。作業キューには、環境作成者（Environment Maker）などのロールも必要です。

## 作業キュー

処理したいデータを「1件ずつの項目」としてためておき、順にさばく仕組みです。請求書を100件処理するとき、100件を項目として入れておけば、途中で止まっても残りから続けられます。複数のロボットで分けることも、人が確認することもできます。

- **優先度と期限**：急ぐものから先に処理します。
- **状態**：待機中、処理中、保留、処理済み、エラーなどが付きます。
- **自動の再試行**：作業キューの設定でオンにしておくと、デスクトップフローで処理しているときのシステム側のエラー（IT 例外）を、決めた回数まで自動でやり直せます。
- **一意のキー**：同じデータが二重に入るのを防ぎます。
- **入力の検証**：JSON か XSD の形に合わないデータを断れます。形（スキーマ）は、一度決めると変えられません。
- **SLA**：決めた時間に間に合わない項目と、間に合わなくなりそうな項目を見つけます。期限を決めずに入れた項目は、この時間を過ぎると期限切れになります。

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
- 数百件、数千件を数秒でさばくような使い方には向きません。公式は、代わりに Azure Service Bus のキューなどを検討するよう案内しています。

アクションは[作業キューのアクション一覧]({{ '/features/pad-actions-workqueue-log-test/' | relative_url }})にあります。

## 実行の監視

- **デスクトップフローの活動状況**：最近の実行、エラー、マシン、実行中のフローをグラフで見られます。Power BI のひな形も用意されています。
- **デスクトップフローの実行**：実行の一覧です。状態、時間、呼び出したクラウドフローがわかります。デザイナーから動かしたときは、アクションのログは集められません。
- **実行の詳細**：アクションごとの成否と時間、フローに渡した値と返ってきた値を見られます。
- **実行待ちの列**：待っている実行の順番を見て、優先度を変える、先頭に移す、呼び出し元のクラウドフローごと取り消す、といった操作ができます。
- **実行履歴の整理**：実行履歴は Dataverse にたまります。Power Platform 管理センターの一括削除で、古い履歴をまとめて消せます。消した履歴は元に戻せません。

## ログの形式

- **V1**：以前からの形式で、既定です。
- **V2**：大量のログに向いた形式です。1回の実行で残せるのは、少なくとも10万のアクションで、内容や実行時間によっては1,000万までとされています（V1 は約5万から8万まで。ただし、動作環境のページには1万件までとあり、公式の説明がそろっていません）。保存する期間も決められます。ログの置き場所には、Dataverse のログ容量を使います。実行の途中の様子も、ほぼリアルタイムで見られます。使えるのは、クラウドフローから動かした実行だけです。

管理者は、ログを残す、失敗したときだけ残す、残さない、を環境ごとに選べます。V2 では、ログのくわしさも5段階から選べます。フローごとにも変えられますが、環境の設定より少なくはできません。
