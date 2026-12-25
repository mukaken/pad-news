---
layout: post
title: "2026年 第1期（4月〜9月）のリリース計画の結果　PAD の19件はどこまで出たか"
date: 2026-12-25 11:05:00 +0900
categories: [roadmap]
summary: "Microsoft が最後に公開した半年ごとの計画「2026 release wave 1」から、デスクトップフローの19件の予定と結果を照らし合わせました。12月25日の時点で提供を確かめられなかったのは3件です。"
sources:
  - title: "What's new and planned for Power Automate, 2026 release wave 1（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/previous-versions/power-platform/release-plan/2026wave1/power-automate/planned-features"
  - title: "Change history for 2026 release wave 1（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/release-plan/2026wave1/change-history"
  - title: "MC1472191 Power Automate - Create and manage custom dashboard tiles（メッセージ センターの転載サイト・英語）"
    url: "https://mc.merill.net/message/MC1472191"
  - title: "2026 release wave 1 plans for Microsoft Dynamics 365, Microsoft Power Platform, and Copilot Studio offerings（公式ブログ・英語、2026年3月18日）"
    url: "https://www.microsoft.com/en-us/dynamics-365/blog/business-leader/2026/03/18/2026-release-wave-1-plans-for-microsoft-dynamics-365-microsoft-power-platform-and-copilot-studio-offerings/"
  - title: "UI アクセスの有効化（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/enable-ui-access"
---

Microsoft は、半年ごとに新機能の計画を公開してきました。その最後が、2026年4月から9月までの「2026 release wave 1」です。デスクトップフローの19件が、計画のとおりに出たかを調べました。

計画のページの最終更新は**2026年9月1日**で、10月からは更新されない保存用のページになっています。そのあとの動きは、当サイトのリリース記事と、新しいロードマップ（12月25日に確認）で補いました。

## 提供を確かめられた機能（16件）

| 機能（当サイトの訳） | 計画のページの日付 | 段階 | 関連する記事 |
|---|---|---|---|
| バージョン管理 | 2026年5月13日 | 一般提供 | [2604]({{ '/2026/04/14/pad-2604-release/' | relative_url }}) |
| バージョンの比較 | 2026年5月13日 | 一般提供 | [2605]({{ '/2026/05/13/pad-2605-release/' | relative_url }}) |
| サブフロー単体のテスト | 2026年5月13日 | 一般提供 | [2605]({{ '/2026/05/13/pad-2605-release/' | relative_url }}) |
| 管理者権限のアプリを無人実行で操作 | 2026年5月18日 | 一般提供 | なし |
| 変数の既定値でのデバッグ | 2026年6月23日 | 一般提供 | [2606]({{ '/2026/06/23/pad-2606-release/' | relative_url }}) |
| PGP の暗号化と復号 | 2026年7月16日 | 一般提供 | [2607]({{ '/2026/07/16/pad-2607-release/' | relative_url }}) |
| フローチェッカーの通知の設定 | 2026年7月16日 | 一般提供 | [2607]({{ '/2026/07/16/pad-2607-release/' | relative_url }}) |
| 時間とコストの節約の測定 | 2026年7月16日 | 一般提供 | なし |
| 作業キューの項目の CSV 書き出し | 2026年7月31日 | 一般提供 | なし |
| 無人実行の動画ログ | 2026年4月30日 | プレビュー | [2603]({{ '/2026/04/01/pad-2603-release/' | relative_url }}) |
| ローカルの AI モデルとの接続 | 2026年6月30日 | プレビュー | [2606]({{ '/2026/06/23/pad-2606-release/' | relative_url }}) |
| 今の Python での実行 | 2026年7月31日 | プレビュー | [2607]({{ '/2026/07/16/pad-2607-release/' | relative_url }}) |
| PowerPoint の操作 | 2026年7月31日 | プレビュー | [2607]({{ '/2026/07/16/pad-2607-release/' | relative_url }}) |
| Power Apps のアプリの実行 | プレビュー 2026年5月29日、一般提供は9月の予定 | 一般提供 | [2608]({{ '/2026/08/19/pad-2608-release/' | relative_url }}) |
| フローチャート表示 | プレビューは8月の予定 | プレビュー | [2607]({{ '/2026/07/16/pad-2607-release/' | relative_url }}) |
| スケジュール トリガー | プレビューは8月の予定 | プレビュー | [10月・11月の更新]({{ '/2026/11/10/power-platform-october-november-2026-update/' | relative_url }}) |

日付は計画のページの記録で、PAD の新しい版が出た日とは少しずれるものがあります。たとえばバージョン管理は、4月の 2604 のリリースノートで一般提供とされていました。

**管理者権限のアプリの操作**は、UI オートメーションの部品だけを「UI アクセス」という権限で動かす仕組みです。PAD そのものを管理者として動かさなくても、管理者権限で開いたアプリを操作できます。計画の名前は「無人実行」ですが、公式の説明ページでは有人実行でも使えるとされています。既定ではオフなので、PAD 2.68 以降を入れたマシンのレジストリで有効にします。

## 提供を確かめられなかった機能（3件）

次の3件は、9月1日の時点で提供済みの印がなく、12月25日のロードマップにも載っていません。1件は延期の案内がありましたが、残りの2件は、提供されたのか、延びたのか、やめたのかを確かめられませんでした。

- **Copilot で前の指示を参照する機能**：一般提供は2026年5月の予定でした。プレビューは2025年6月に始まっています。
- **ダッシュボードに自分用のタイルを作る機能**：プレビューは2026年9月の予定でした。9月22日のメッセージ センターの案内（MC1472191、転載サイトで確認）では延期とされ、新しい日付は示されていません。
- **マシンとフローの使用率をダッシュボードで見る機能**：一般提供は2026年9月の予定でした。

## 計画から外れた機能

変更の記録には、デスクトップフローに関わる2件の取り下げも載っています。

- **無人実行の動画ログをポータルで見る機能**（8月17日に取り下げ）：「次の期に移した」と書かれています。今のロードマップには見当たりません。
- **ホスト型マシンの VM イメージを取って、ひな形にする機能**（6月2日に取り下げ）：優先度が下がり、提供しないと書かれています。

## 時期はどれくらい動いたか

変更の記録では、フローチャート表示、スケジュール トリガー、Python、PowerPoint、ダッシュボードの2件、Power Apps のアプリの実行、サブフローのテストの8件で、予定の月が変更されていました。19件のうちの4割ほどです。

ロードマップの月は、目安として見るのがよさそうです。社内の計画に入れるなら、少し余裕を持たせておくと安心です。

## これからはどこを見るか

半年ごとの計画は、これが最後です。2026年9月からは、随時更新のロードマップに変わりました。詳しくは[ロードマップの変更についての記事]({{ '/2026/08/25/release-waves-to-always-on-roadmap/' | relative_url }})を、今の予定は[ロードマップの一覧]({{ '/2026/12/25/pad-roadmap/' | relative_url }})を見てください。
