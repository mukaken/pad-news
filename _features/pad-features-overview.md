---
layout: post
title: "PADの機能一覧　全体像・アカウント別の違い・動作環境"
date: 2026-12-24 11:26:00 +0900
group: functions
categories: [features]
summary: "PAD でできることの全体像と、無料版と Premium で使える機能の違い、必要なライセンス、PC の条件をまとめました。"
sources:
  - title: "デスクトップフローの紹介（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction"
  - title: "Windows 11 での始め方（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/getting-started-windows-11"
  - title: "前提条件と制限（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/requirements"
  - title: "プレミアムの RPA 機能（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/premium-features"
  - title: "アーキテクチャ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/pad-architecture"
  - title: "Microsoft アカウントでの始め方（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/getting-started-msa"
  - title: "職場または学校アカウントでの始め方（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/getting-started-freeorg"
  - title: "組織のプレミアムアカウントでの始め方（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/getting-started-org"
  - title: "Dataverse データベースの作成（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-database"
  - title: "AI Builder クレジットの終了（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/ai-builder/endofaibcredits"
  - title: "ログの設定（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/configure-desktop-flow-logs"
---

Power Automate for desktop（PAD）は、Windows の操作を自動化するアプリです。Windows 11 には最初から入っています。Web ページ、デスクトップアプリ、Excel、ファイル、メールなどの操作を「デスクトップフロー」として組み立て、くり返し実行できます。

## 大きく分けた機能

- **コンソール**：フローの一覧、実行、設定をする最初の画面です。
- **フローデザイナー**：アクションを並べてフローを作る画面です。
- **アクション**：動作の部品です。公式の一覧には56のグループと463個のアクションがあります。
- **レコーダー**：自分の操作を記録して、アクションに変えます。
- **UI 要素と画像**：操作する相手を見分けるための情報です。
- **変数と式**：データを入れて計算や加工をします。
- **エラー処理とデバッグ、テスト**：止まらないフローにするための機能です。
- **クラウドとの連携**：クラウドフローからの実行、スケジュール、監視、共有です。多くは Premium が必要です。

## アカウントで変わること

次の3種類のアカウントで使えます。

| | Microsoft アカウント | 職場または学校アカウント | 組織のプレミアムアカウント |
|---|---|---|---|
| フローの保存先 | OneDrive（個人用） | 既定の環境の Dataverse | 各環境の Dataverse |
| 標準のアクションと実行 | 使える | 使える | 使える |
| レコーダー | 使える | 使える | 使える |
| エラー処理 | 使える | 使える | 使える |
| クラウドフローからの実行とスケジュール | 使えない | 使えない | 使える |
| フローの共有 | 使えない | 使えない | 使える |
| 実行の記録の一元管理 | 使えない | 使えない | 使える |
| AI Builder、プレミアムのコネクタ、無人実行（別のライセンス） | 使えない | 使えない | 使える |

職場または学校アカウントで使うには、既定の環境に Dataverse のデータベースが必要です。無料で使う場合は、インストールしたあと初めてサインインしたときに、自動で作られます。

## プレミアムの機能

公式の一覧にある、プレミアムの RPA 機能です。

- クラウドフローからの自動実行とスケジュール実行
- プレミアムのコネクタとカスタムコネクタ
- AI Builder
- プロセスマイニング
- カスタムアクション
- UI 要素コレクション
- フローの共有と共同編集
- 複数の環境の使い分け
- フローの一元管理とくわしい実行ログ
- 実行の監視
- 実行待ちの列（キュー）の管理と優先順位
- マシンとマシングループの管理、ホスト型の RPA
- 利用状況の分析
- Microsoft のサポート
- 作業キュー
- 資格情報

## ライセンス

- **Power Automate Premium**：無人実行とホスト型 RPA を除く、プレミアムの機能が使えます。
- **Power Automate Process**：人がいない状態で動かす「無人実行」に必要です。
- **AI Builder**：使った分だけクレジットを消費します。以前は専用のクレジットを追加で買え、Premium にも付いていましたが、2026年11月1日で終わりました。すでに持っている分は契約期間の終わりまで使え、そのあとは Copilot クレジットが必要です。
- **従量課金**：Azure の契約を使い、使った分だけ支払います。環境ごとに有効にするもので、その環境の中で、プレミアムの機能のほとんどを使えます。
- **試用版**：90日間使えます。

金額は変わることがあるので、Microsoft の料金ページで確かめてください。

## 記事に付けた印の見方
{: #plan-marks}

機能の記事とレシピには、その機能を使うのに必要な Power Automate のプランの印を付けています。記事そのものは、どれも無料で読めます。

- {% include plan-chip.html plan="free" %}：無料版の PAD で使えます。個人の Microsoft アカウントか、無料の職場または学校アカウントで、作って自分の PC で動かせます。どちらか一方だけで使えるときは、そう書いています。
- {% include plan-chip.html plan="mixed" %}：無料版で使える部分と、Premium が必要な部分があります。どこに必要かは、記事の最初と見出しの下に書いています。
- {% include plan-chip.html plan="paid" %}：Power Automate Premium のプランが必要です。90日間の試用版でも試せます。従量課金制の環境なら、Premium の代わりに使った分の支払いで使える機能もあります。無人実行の Process、ホスト型 RPA の Hosted Process、AI Builder のクレジットのように、別のものが要るときは、記事に書いています。
- {% include plan-chip.html plan="unclear" %}：公式ページを調べても、料金の条件が書かれていなかった部分です。見出しの下にだけ付けています。

「別に必要」は、PAD のほかに用意するものです。印が「無料版でOK」でも、Excel や Outlook などは含まれません。印は、{{ site.data.plans.checked | date: "%Y年%-m月%-d日" }}に Microsoft の公式ページで確かめました。条件は変わることがあるので、仕事で使う前に、各記事の出典も確かめてください。

## 動作環境

- **OS**：Windows 10 と 11（Home、Pro、Enterprise）、Windows Server 2016、2019、2022、2025。ARM のプロセッサーには対応していません。
- **Windows Home の制限**：作成とローカルでの実行はできますが、クラウドからの実行はできません。
- **最低限の性能**：1GHz 以上で2コア以上の CPU（無人実行は4コア以上）、メモリ 2GB、空き容量 1GB
- **すすめられている性能**：1.6GHz 以上の CPU、メモリ 4GB、空き容量 2GB

## 知っておきたい制限

- 1回の実行で記録されるアクションは1万件までです。超えた分も動きますが、記録には残りません（クラウドフローから動かした実行では、管理者がログを新しい形式の V2 に変えると、もっと多く残せます）。
- 新しいバージョンで作ったフローは、古いバージョンでは開けないことがあります。
- デスクトップフローを Microsoft Copilot Studio のツールとして使うことには対応していません。

## しくみ

クラウドから実行するときは、PC の中の「UIFlowService」という Windows サービスが、クラウドからの指示を受け取ります。通信は PC の側から Azure Relay に向けて始めるので、外から入るためのポートを開ける必要はありません。以前使われていたオンプレミスデータゲートウェイは、もうサポートされていません。
