---
layout: post
title: "PADの機能一覧　レコーダーと、アプリ・Web・仮想デスクトップの自動化"
date: 2026-12-24 11:30:00 +0900
group: functions
categories: [features]
summary: "操作を記録してフローに変えるレコーダーと、デスクトップアプリ、Web ページ、Citrix やリモートデスクトップを自動化する方法です。"
sources:
  - title: "フローの記録（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/recording-flow"
  - title: "デスクトップアプリの自動化（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/desktop-automation"
  - title: "Web ページの自動化（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/automation-web"
  - title: "仮想デスクトップでの自動化（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/virtual-desktops"
  - title: "Copilot による記録（非推奨）（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-flow-using-ai-recorder"
  - title: "Java アプリの自動化（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/java"
  - title: "リモートデスクトップアプリの使用（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/handle-issues-when-using-remote-desktop-applications"
---

## レコーダー

自分のマウスとキーボードの操作を記録して、アクションに変える機能です。デザイナーの「レコーダー」から始めます。記録の途中で止める、コメントを付ける、いらない手順を消すこともできます。終わると、アクションと UI 要素がフローに加わります。

画像は、バージョン 2612 の画面です。押すと大きく表示できます。

{% include shot.html file="features/screens/recorder.webp" alt="レコーダーの画面。「記録」のボタンで始め、終わったら「完了」を押す" w="315" h="629" max="315" %}

条件分岐やくり返しは記録できません。記録したものをそのまま使うより、下書きとして使い、あとから直すのがおすすめです。

### 記録の方式

レコーダーの右上の「⋮」にある「キャプチャ モード」で選びます。

{% include shot.html file="features/screens/recorder-menu.webp" alt="レコーダーの右上のメニュー。「新しい Web ブラウザーを起動する」と「キャプチャ モード」" w="315" h="629" max="315" %}

- **UI オートメーション（UIA）**：今の多くの Windows アプリに向いた、既定の方式です。
- **MSAA**：古いアプリで、部品がうまく取れないときに使います。
- **UIA3 Raw**：部品の細かい階層まで必要な、上級者向けの方式です。
- **画像による記録**：部品の情報を出さないアプリ向けです。「画像記録」を選んで使います。画面の画像と OCR で場所を見分けます。

### Web の記録

レコーダーの右上の「⋮」にある「新しい Web ブラウザーを起動する」で Edge、Chrome、Firefox、Internet Explorer を開くか、すでに開いているブラウザーで記録します。

### Copilot による記録（非推奨）

話しながら操作してフローを作る機能（Record with Copilot）は、廃止されて使えなくなりました。公式では、文章からフローを作る Copilot（プレビュー、米国の環境だけ）か、Copilot Studio のコンピューター操作の機能が代わりとして案内されています。

## デスクトップアプリの自動化

[UI オートメーション]({{ '/features/pad-actions-ui-automation/' | relative_url }})のアクションと、UI 要素を組み合わせます。ウィンドウ全体を動かすアクションと、中のボタンや入力欄を使うアクションがあります。Java 7 以降のアプリも、専用のファイルを入れると操作できます。PAD のインストール画面で選ぶか、あとから「ヘルプ」のトラブルシューティング ツールを開き、「UI/Web オートメーションの問題のトラブルシューティング」を実行すると入れられます。

## Web ページの自動化

[ブラウザー自動化]({{ '/features/pad-actions-browser-http/' | relative_url }})のアクションを使います。最初にブラウザーを開き、入力、クリック、データの取り出しをします。複数のページに分かれた表も、次のページへの部品を指定すれば、まとめて取り出せます。ブラウザーを使わずに API を呼び出す HTTP のアクションもあります。

## 仮想デスクトップの自動化

リモート先の画面の中の部品も、手元の PC のフローから操作できます。

- **対応**：Citrix Desktop、Citrix Virtual Apps、Windows のリモートデスクトップ（RDP）、RemoteApp の4つだけです。ほかの仮想デスクトップには対応していません。
- **準備**：リモート先に「仮想デスクトップ用の Power Automate エージェント」を入れて、動かしておきます。手元の PAD とバージョンが違うときは、記録や取り込みを始めるときに出る画面で「同期」を選ぶとそろいます。フローの実行中は、自動でそろいます。
- **使えない組み合わせ**：Windows Home。Microsoft Store 版の PAD もそのままでは使えず、公式は Microsoft Visual C++ 再頒布可能パッケージを入れる方法を案内しています。
- **注意**：リモートのウィンドウを最小化すると、部品を見つけられません。先に「ウィンドウにフォーカスする」アクションで、そのウィンドウを前に出しておきます。取り込んだ部品は、取り込んだ相手のマシンに結び付くので、別のマシンで使うには取り込み直します。
- **遠隔操作ソフト**：TeamViewer やクイック アシストのように、PAD に外部のライブラリを組み込むソフトで PAD の PC を操作すると、PAD が固まることがあります。公式は、Windows のリモートデスクトップ接続などを使うようすすめています。

## 関連するエラー

- [仮想デスクトップ、ピクチャ イン ピクチャでの操作エラー]({{ '/errors/virtual-desktop/' | relative_url }})
- [Java のアプリの部品を取れない]({{ '/errors/java-elements/' | relative_url }})
