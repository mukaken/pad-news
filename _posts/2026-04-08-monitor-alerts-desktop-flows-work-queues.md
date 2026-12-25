---
layout: post
title: "Power Platform の監視アラートが一般提供に　デスクトップフローと作業キューの不調に早く気づく"
date: 2026-04-08 09:00:00 +0900
categories: [blog]
summary: "フローの調子が悪くなると知らせる Monitor のアラートが一般提供になり、作業キューのアラートもプレビューで加わりました。最初から有効なアラートと、自分で作るアラートの違いを整理します。"
sources:
  - title: "Power Platform Monitor Alerts Are Now Generally Available（Microsoft Power Platform Blog・英語、2026年4月8日）"
    url: "https://www.microsoft.com/en-us/power-platform/blog/power-apps/power-platform-monitor-alerts-are-now-generally-available/"
  - title: "New enhancements to work queues that will transform how your teams manage and monitor automated workflows（Microsoft Power Platform Blog・英語、2026年3月4日）"
    url: "https://www.microsoft.com/en-us/power-platform/blog/power-automate/new-enhancements-to-work-queues-that-will-transform-how-your-teams-manage-and-monitor-automated-workflows/"
  - title: "アラートの説明（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/admin/monitoring/alerts"
  - title: "Power Automate の指標と推奨事項（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/admin/monitoring/monitor-power-automate"
---

*日付は元の記事の公開日です。この記事は2026年12月25日にまとめました。*

Power Platform 管理センターの監視機能「Monitor」のアラートが、一般提供になりました。アプリ、エージェント、クラウドフローと並んで、**デスクトップフロー**も対象です。3月の記事で紹介された**作業キュー**のアラートは、プレビューで加わっています。

## 2種類のアラート

| | 最初から有効なアラート | 自分で作るアラート |
|---|---|---|
| 作る人 | Microsoft | テナントか環境の管理者 |
| デスクトップフローの条件 | 1日100回以上動くフローの成功率が 90% を下回ったとき | 指標としきい値を自分で決める |
| 環境 | すべての環境 | マネージド環境だけ |
| メール | 届かない（管理画面に出る） | 通知の種類でメールを選んだときに届く |

表の条件は、11月に更新された公式ドキュメントの内容です。最初から有効なアラートは、変更もオフにすることもまだできません。

**メールで知りたいときは、自分でアラートを作り、「通知の種類」（Notification type）でメールを選ぶ必要があります。** メールの送り先は、自分のほかに4件までと書かれています。

## デスクトップフローの指標

公式ドキュメントに載っているデスクトップフローの指標は、次の2つです。

- **待ち行列での時間**（Time in queue）：マシンが割り当てられるまでの待ち時間です。平均ではなく、待ちが長かった上位10%のフローが少なくとも何秒待ったかを示します。長いときは、マシンの台数や優先順位の見直しがすすめられます。
- **待ち行列でのエラーの数**（Run queue errors count）：実行が始まる前に起きたエラーの合計です。

どちらもフローが始まる前の指標なので、主に**マシンの足り具合**を見るのに向いています（当サイトの見方）。成功率を条件にしたメールをデスクトップフローで作れるかは、この表からは読み取れませんでした。

## 作業キューのアラート

作業キューでは、期限（SLA）を守れなかった項目の数が決めた値を超えたときに知らせます。期限を設定した作業キューで役に立ちます。

3月の記事では、オートメーション センターで複数の作業キューをまとめて見られる画面も紹介されました。担当者は、キューを1つずつ開かなくても全体の様子が分かります。

## すぐには届かない

アラートの確認は、基本的に**1日1回**です。止まった瞬間に知らせる仕組みではないので、急ぎのフローには、エラー処理の中で自分で通知を送る方法も残しておくのが安全です。

11月には、1時間ごとに確認するアラートのプレビューが始まりました。ただし、対象はクラウドフローやアプリ、エージェントで、**デスクトップフローは入っていません**。

## そのあとに加わったもの

アラートが出たときに動くトリガーが、11月にプレビューで加わりました。Teams への投稿などにつなげられます。使うにはテナント管理者のアカウントが必要です。アラートの側でも、「通知の種類」でコネクタを含むもの（「コネクタ」か「メールとコネクタ」）を選んでおきます。最初から有効なアラートと、1時間ごとのアラートは、まだこのトリガーでは使えません。

作業キューや監視の画面そのものの説明は、[作業キューと監視の機能の記事]({{ '/features/pad-features-work-queue-monitor/' | relative_url }})にあります。
