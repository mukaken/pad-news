---
layout: post
title: "PADの機能一覧　フローの実行方法"
date: 2026-12-24 11:35:00 +0900
group: functions
categories: [features]
summary: "コンソール、ショートカット、URL、クラウドフロー、無人実行、ピクチャ イン ピクチャなど、フローを動かす方法を全部まとめました。"
sources:
  - title: "クラウドフローからの実行（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/trigger-desktop-flows"
  - title: "無人実行（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-unattended-desktop-flows"
  - title: "順番に実行（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-desktop-flows-sequentially"
  - title: "同時に実行（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-desktop-flows-concurrently"
  - title: "実行のベストプラクティス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-desktop-flows-best-practices"
  - title: "URL とショートカットからの実行（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-desktop-flows-url-shortcuts"
  - title: "キーボードショートカットからの実行（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-desktop-flows-via-keyboard-shortcuts"
  - title: "実行中の通知（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/runtime-notifications"
  - title: "ピクチャ イン ピクチャ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-desktop-flows-pip"
  - title: "無人実行の画面解像度（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/set-screen-resolution-unattended-mode"
  - title: "Power Automate for desktop 2607 リリースノート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2607"
  - title: "Schedule desktop flows with Scheduled triggers (preview)（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/schedule-desktop-flows"
---

## 自分の PC で動かす

{% include plan-line.html plan="free" %}

- **コンソール**：フローの行の実行ボタンで動かします。自分の PC で直接動かせるフローは、一度に1つです。
- **デザイナー**：上の「実行」で動かします。作りながら試すときに使います。横の矢印からは、[AI の修復を付けた実行]({{ '/features/pad-features-copilot/' | relative_url }})も選べます。
- **キーボードショートカット**：フローのプロパティでキーを決めておくと、どこからでも動かせます。一時停止、再開、停止のキーもあります。
- **デスクトップショートカット**：フローを右クリックして作ります。
- **URL**：ブラウザー、「ファイル名を指定して実行」、コマンドプロンプト、タスク スケジューラなどから動かせます。形は次のとおりです。

```
ms-powerautomate:/console/flow/run?workflowId=フローのID
```

環境の ID も入った URL が、フローのプロパティの「詳細」に出るので、コピーして使えます。文字、数値、ブール値の入力変数なら、URL に値を付けることもできます。URL やショートカットで動かすと、確認の画面が出ます。知らないうちに動かされるのを防ぐためのものなので、出たままにしておくのが安全です。

### 実行中の表示

コンソールから動かしたときは、Windows の通知か、専用の監視ウィンドウで進み具合を見られます。監視ウィンドウには、動いているサブフローとアクションの名前が出ます。

### ピクチャ イン ピクチャ

フローを別の画面の中で動かし、その間も自分の作業を続けられる機能です。デザイナーでは、「デバッグ」メニューの「Picture-in-Picture モードを有効にする」から、次の2つのどちらかを選びます。

{% include shot.html file="features/screens/picture-in-picture-menu.webp" alt="「デバッグ」メニューの「Picture-in-Picture モードを有効にする」。「子セッション モードを有効にする」と「仮想デスクトップ モードを有効にする」が選べる" w="620" h="400" %}

画像は、バージョン 2612 の画面です。押すと大きく表示できます。

- **子セッション**：もう1つの Windows の画面を開きます。マウスとキーボードの操作もできます。
- **仮想デスクトップ**：フローごとに切り離された場所で動かします。2607 で一般提供になりました。実際のマウスやキーの操作、画像を使うアクション、スクリーンショットには対応していません。

使えるのは Windows 10 と 11 の Pro か Enterprise、または Windows Server です。最初の有効化には管理者権限が必要です。同じブラウザーのプロファイルや Office のアプリは、両方の画面で同時に開けません。クラウドフローから動かすときは、有人実行の子セッションだけに対応しています。

## スケジュール トリガーで動かす（プレビュー）

{% include plan-line.html plan="paid" text="有人で動かす場合です。無人で動かすには、Process のライセンスが必要です。" %}

クラウドフローを作らずに、デスクトップフローを決まった時刻にくり返し動かせます。Power Automate ポータルのオートメーション センター（Automation center）で作ります。公開したフローと、登録したマシンかマシングループが必要です。地域ごとに順に提供されているため、まだ出ないことがあります。くわしくは[10月・11月の更新の記事]({{ '/2026/11/10/power-platform-october-november-2026-update/' | relative_url }})で紹介しています。

## クラウドフローから動かす

{% include plan-line.html plan="paid" text="無人実行には、Process のライセンスも必要です。" %}

クラウドフローに「デスクトップ用 Power Automate で構築したフローを実行する」アクションを置くと、スケジュールや、メールが届いたときなどをきっかけに動かせます。入力変数を渡し、出力変数を受け取れます。プレミアムのライセンスが必要です。ライセンスが要るのは、デスクトップフローの接続を作った人です。

- **有人実行（アテンド型）**：人がサインインしている PC で動きます。
- **無人実行（非アテンド型）**：誰もサインインしていない PC に、Power Automate がサインインして動かします。Process のライセンスが別に必要です。

無人実行の前に、次の点を確かめておきます。

- すべてのユーザーがサインアウトしていること。Windows 10 と 11 では、画面がロックされただけの状態でも動きません。
- 使うアカウントが、リモートデスクトップで接続できること
- 画面の解像度。作ったときと違うと、部品が見つからないことがあります。フローの詳細で固定できます。

無人実行が失敗したときに、直前の様子を動画で残す「動画ログ」もあります。2.66 以降で、クラウドフローのアクションの詳細パラメーターにある「Video logs」をオンにして使います。既定では失敗する前の60秒が、フローを動かしたマシンに保存されます。ログの残し方と、2027年1月に予定されている再生の機能は、[実行の再生とログの記事]({{ '/2027/01/01/pad-run-replay-external-logs/' | relative_url }})にまとめました。

### 制限

- 1つの接続で動かせるのは、1分間に70回までです。
- 渡せる入力の大きさは 2MB までです。

## たくさん動かす

{% include plan-line.html plan="paid" %}

- **順番に動かす**：同じ PC で重なったフローは、優先度と時刻の順に待ちます。待てるのは12時間までです（「サインインで接続」の接続では1時間まで）。
- **同時に動かす**：Windows Server では、別々のユーザーで同時に動かせます。3つ以上を同時に動かすには、リモートデスクトップ サービス（RDS）が必要です。
- **マシングループ**：複数の PC に仕事を振り分けます。くわしくは[マシンの記事]({{ '/features/pad-features-machines/' | relative_url }})へ。

24時間を超えるような長いフローでは、クラウドフローのアクションのタイムアウトを延ばしておきます。

## 関連するレシピ

- [土日と祝日にはフローを動かさない]({{ '/recipes/date-skip-holiday/' | relative_url }})

## 関連するエラー

- [フローの開始に失敗しました]({{ '/errors/flow-not-start/' | relative_url }})
- [無人実行で、画面（セッション）を作れない]({{ '/errors/unattended-session/' | relative_url }})
- [非インタラクティブ モードで…できません]({{ '/errors/non-interactive/' | relative_url }})
- [空いているコンピューターがない（NoCandidateMachine）]({{ '/errors/queue-no-machine/' | relative_url }})
- [クラウドから動かしたときの英語のエラー コード一覧]({{ '/errors/desktop-flow-codes/' | relative_url }})
