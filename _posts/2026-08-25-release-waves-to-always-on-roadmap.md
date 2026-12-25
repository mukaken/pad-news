---
layout: post
title: "年2回のリリース計画が終わり、随時更新のロードマップへ　PAD の予定の調べ方が変わりました"
date: 2026-08-25 09:00:00 +0900
categories: [blog, roadmap]
summary: "Power Platform の新機能の予定は、2026年9月から Microsoft 365 と同じロードマップで随時公開されるようになりました。PAD の項目だけを追いかける方法も紹介します。"
sources:
  - title: "One always-on roadmap: Dynamics 365, Power Platform, and Dataverse join the AI at Work roadmap（Microsoft Dynamics 365 Blog・英語、2026年8月25日）"
    url: "https://www.microsoft.com/en-us/dynamics-365/blog/business-leader/2026/08/25/one-always-on-roadmap-dynamics-365-power-platform-and-dataverse-join-the-ai-at-work-roadmap/"
  - title: "Microsoft Copilot Roadmap（Microsoft 365 ロードマップ・英語）"
    url: "https://www.microsoft.com/en-us/microsoft-365/roadmap"
---

*日付は元の記事の公開日です。この記事は2026年12月25日にまとめました。*

Microsoft は、Power Platform と Dynamics 365、Dataverse の新機能の予定を、Microsoft 365 と同じロードマップにまとめると発表しました。年2回公開していた「release wave」の計画は、2026年 第1期で終わりです。

## 何が変わったか

| | これまで | 2026年9月から |
|---|---|---|
| 公開の時期 | 年2回、まとめて | 計画が決まった項目から随時 |
| 場所 | Microsoft Learn のリリース計画と Release Planner | Microsoft 365 のロードマップ |
| 状態の表示 | プレビューと一般提供の日付 | 開発中、展開中、提供済み |

- **Release Planner** は、2026年11月15日までに終了と案内されました。保存した表示の設定は引き継がれません。
- **Learn のリリース計画**は、過去の記録として残りますが、新しい計画は載りません。
- プレビューか一般提供の日付が2026年6月1日以降の項目が、新しいロードマップに移る対象です。

製品の作り方や出し方が変わるわけではない、とも書かれています。PAD の新しい版は、12月までほぼ毎月、これまでどおり出ています。

ブログでの名前は「AI at Work roadmap」ですが、12月25日に開いたときのページの題名は「Microsoft Copilot Roadmap」でした。題名に Copilot とあっても、PAD の項目はここに載っています。

## PAD の項目を追いかける方法

1. [ロードマップ](https://www.microsoft.com/en-us/microsoft-365/roadmap)を開き、**Products** で **Power Automate** を選びます。
2. **Platform** で **Desktop** を選ぶと、PAD の項目にかなり絞れます。
3. 続けて見るなら、RSS に登録するか、CSV に書き出して前回と比べます。

気をつけたい点が2つあります。

- **「Desktop」だけでは漏れます**：スケジュール トリガーや AI による UI オートメーションの修復は「Web」に分類されています。検索欄に「desktop flows」と入れても、説明文にこの言葉がない項目は出ません。Products を「Power Automate」だけにして、全件に目を通すのが確実です。12月25日の時点では30件ほどです。
- **「提供済み」でも、説明ページではプレビューのままのことがあります**：スケジュール トリガーがその例です（12月25日時点）。実際の段階は、Learn の説明ページでも確かめてください。

AI ツールからロードマップを調べられる MCP サーバー（Release Communications MCP Server）も用意されています。

## 当サイトでの扱い

PAD の項目を日本語でまとめた[ロードマップの一覧]({{ '/2026/12/25/pad-roadmap/' | relative_url }})を作りました。最後のリリース計画がどうなったかは、[2026年 第1期の結果]({{ '/2026/12/25/pad-2026-wave-1-results/' | relative_url }})で見られます。
