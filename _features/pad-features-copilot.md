---
layout: post
title: "PADの機能一覧　Copilot と AI の機能"
date: 2026-12-24 11:34:00 +0900
group: functions
categories: [features]
summary: "文章からのフロー作成、質問への回答、要約、画面の変化への自動対応など、AI を使う機能と使える条件をまとめました。"
sources:
  - title: "PAD の Copilot（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/copilot-in-power-automate-for-desktop"
  - title: "Copilot による実行状況の分析（プレビュー）（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/use-copilot-to-analyze-desktopflow-activity"
  - title: "自己修復（プレビュー）（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/self-healing"
  - title: "AI による UI オートメーションの修復（プレビュー）（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/ai-assisted-ui-automation-repair"
  - title: "フローのエラーの修復（廃止予定）（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/repair-at-runtime"
  - title: "自然言語から Power Fx（プレビュー）（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/natural-language-powerfx"
  - title: "Copilot による記録（非推奨）（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-flow-using-ai-recorder"
  - title: "スクリプトのアクション（コードを作る機能の地域）（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/scripting"
  - title: "コンソール（説明文を作る機能の地域）（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/console"
  - title: "Power Automate for desktop 2606 リリースノート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2606"
---

AI の機能は、使えるアカウントと地域が機能ごとに違います。個人の Microsoft アカウントでは使えません。変わりやすい部分なので、最新の条件は出典のページで確かめてください。

## PAD の中の Copilot

{% include plan-line.html plan="unclear" text="職場または学校アカウントで使えます。公式ページに、料金の条件は書かれていません。" %}

コンソールでは右上の「Copilot」から、デザイナーでは右端の Copilot のアイコンから開きます。

{% include shot.html file="features/screens/copilot-console.webp" alt="コンソールで開いた Copilot。「フローを作成する」と「詳細」の例と、文章を入れる欄" w="299" h="700" max="299" %}

文章を入れる欄の上のメニューで、頼むことを選びます。デザイナーでは、フローの作成と編集、質問、要約の3つです。

{% include shot.html file="features/screens/copilot-designer-modes.webp" alt="デザイナーの Copilot のメニュー。「フローを作成または編集する」「詳細」「アクションとサブフローを要約する」" w="382" h="702" max="382" %}

画像は、バージョン 2612 の画面です。押すと大きく表示できます。例文のメールアドレスは、灰色で隠しています。使える地域の条件は、次の表のとおりです。

| 機能 | できること | 公式ページにある地域 |
|---|---|---|
| フローの作成（プレビュー） | 文章で説明したフローを作ります | 米国 |
| 手順の追加と変更（プレビュー） | 今のフローに、文章で説明したアクションを足したり、フローを変えたりします（変更は 2605 から） | 米国 |
| 質問への回答 | PAD の使い方に答え、公式の説明へ案内します | 日本を含む18の国と地域 |
| アクションとサブフローの要約 | 選んだ部分が何をしているかを文章にします | 質問への回答と同じ |
| スクリプトの作成 | PowerShell や Python などのコードを書きます | 質問への回答と同じ |
| SQL の作成（プレビュー） | SQL を書きます | 米国 |
| Power Fx の式の作成（プレビュー） | 式を書きます | 米国 |
| フローの説明の作成 | フローの中身から説明文を作ります | 質問への回答と同じ |

- 文章は英語が前提で、ほかの言語への対応は限られるとされています。質問への回答は、2606 から PAD の表示言語で返るようになりました。
- 作られた内容は、必ず人が確かめてから使います。
- フローの作成で使えるのは、Excel、メール、ファイル、変数など一部のアクションです。画面の操作は、レコーダーで記録するための目印だけが入ります。

## 自己修復（プレビュー）

{% include plan-line.html plan="paid" text="Premium があれば、追加の料金はかかりません。" %}

実行中に UI 要素やウィンドウが見つからないとき、AI が代わりの部品を探して続ける機能です。

- 2.66 以降、組織のプレミアムアカウント、管理者による有効化が必要です。日本など米国以外の環境では、データを別の地域へ移すことも管理者が許可します。
- 直すときに、見つからない部品の画像や、そのウィンドウの画像とタイトルが取り込まれ、AI が部品を探すために使われます。見せたくない情報が写らないかを確かめておきます。
- アクションごとに、エラー処理の画面でオンにします。
- デザイナーからの実行では働きません。
- 違う部品を選んでしまうこともあるので、大事な操作では結果を確かめる仕組みと合わせて使います。

## AI による UI オートメーションの修復（プレビュー）

{% include plan-line.html plan="paid" text="Premium があれば、追加の料金はかかりません。" %}

作っている途中のデバッグで部品が見つからないとき、取り直した部品をもとに、AI が変わりにくいセレクターを提案します。試してから、使うかどうかを決められます。デザイナーの「実行」の横の矢印を押し、「AI 支援付き UI 自動化修復で実行する (プレビュー)」（Run with AI-assisted UI Automation Repair）を選んで始めます。直した内容は、フローを保存するまで確定しません。2.70 以降、組織のプレミアムアカウント、管理者による設定が必要です。

{% include shot.html file="features/screens/run-menu.webp" alt="「実行」の横の矢印のメニュー。「実行」と「AI 支援付き UI 自動化修復で実行する (プレビュー)」" w="420" h="115" max="420" %}

## 実行状況の分析（プレビュー）

{% include plan-line.html plan="unclear" text="公式ページに、料金の条件が書かれていません。元になる実行の監視には Premium が必要です。" %}

ポータルにある、デスクトップフローの活動状況（Desktop flow activity）のページの Copilot に「昨日失敗したフローは？」のように聞くと、実行、エラー、マシンの状況を表やグラフで答えます。間違った答えや足りない答えが返ることもあるので、結果を確かめて使います。米国の環境が必要です。

## 終わる機能

- **フロー エラーの修復**（Repair flow errors）：実行中に Copilot がセレクターの直し方を提案するプレビュー機能です。廃止予定になり、自己修復に置き換わるとされています。
- **Copilot による記録（Record with Copilot）**：もう使えません。

## AI を使うアクション

GPT での文章作成、翻訳、文書の読み取り、ローカル LLM の呼び出しは、[AI のアクション一覧]({{ '/features/pad-actions-ai/' | relative_url }})で紹介しています。
