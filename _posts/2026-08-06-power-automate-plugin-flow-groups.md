---
layout: post
title: "公式ブログの7月・8月の更新　AI コーディング ツール用の Power Automate プラグインで、PAD のフローも実行できる"
date: 2026-08-06 09:00:00 +0900
categories: [blog]
summary: "GitHub Copilot CLI と Claude Code から Power Automate を操作できる公式プラグインが紹介されました。デスクトップフローは一覧と実行ができますが、中身の編集はできません。"
sources:
  - title: "What's new in Power Platform: July/August 2026 feature update（Microsoft Power Platform Blog・英語、2026年8月6日）"
    url: "https://www.microsoft.com/en-us/power-platform/blog/2026/08/06/whats-new-in-power-platform-july-august-2026-feature-update/"
  - title: "Get started with the Power Automate plugin for GitHub Copilot CLI and Claude Code（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/power-automate-plugin-external-tools"
  - title: "Share Process license capacity with flow groups（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/flow-groups"
  - title: "Important changes (deprecations) coming in Power Platform（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/important-changes-coming"
---

*日付は元の記事の公開日です。この記事は2026年12月25日にまとめました。*

この回の Power Automate の話題は2つで、どちらもクラウドフローが中心です。ただ、プラグインのほうはデスクトップフローにも関わります。

## Power Automate プラグイン

GitHub Copilot CLI と Claude Code に入れると、ターミナルでの会話から Power Automate を操作できます。クラウドフローの作成、編集、実行、失敗の調査などを頼めます。

**デスクトップフローでできることは限られています。** 公式ドキュメントの内容は次のとおりです。

| 操作 | できるか |
|---|---|
| デスクトップフローの一覧を見る | できる |
| デスクトップフローを実行する | できる |
| マシン グループを扱う | できる |
| デスクトップフローの中身を編集する | できない |

デスクトップフローには、`/manage-desktop-flows` というコマンドが用意されています。

始めるのに必要なものは、次のとおりです。

- Node.js 18 以降
- Azure CLI と、職場のアカウントでのサインイン
- GitHub Copilot CLI か Claude Code
- 使うフローやコネクタに合った Power Automate のライセンス

操作は、サインインしたアカウントの権限で行われます。新しく作ったクラウドフローは**停止した状態**で保存されるので、中身を確かめてからオンにします。ドキュメントは、まずテスト用の環境で、本番ではないデータを使って試すようすすめています。

2612 のファイルには、GitHub Copilot CLI からデスクトップフローを作成・編集するための部品も入っていました。当サイトが試したときは使えず、公式の発表も見つかっていません。詳しくは [2612 の記事]({{ '/2026/12/24/pad-2612-release/' | relative_url }})にあります。

### そのあとの動き

2026年12月29日に、デスクトップフローの中身も作れる[PAD の MCP サーバー]({{ '/2027/01/01/pad-mcp-server/' | relative_url }})が、ロードマップに加わりました。プレビューは2027年2月の予定です。

クラウドフローのデザイナーにあった Copilot と、文章から作る「説明して設計する」（Describe it to design it）は、**2026年11月30日に終了**しました。文章でクラウドフローを作り続けたい場合の移り先として、公式の案内はこのプラグインを挙げています。作り終わったフローには影響しません。

PAD の中で文章からフローを作る Copilot が終わるという記載は、この案内には見つかりませんでした。話しながら操作して記録する Copilot は、別にすでに廃止されています（[レコーダーの記事]({{ '/features/pad-features-recorder/' | relative_url }})）。

## フロー グループ

プロセス ライセンス1つ分の容量（1日25万アクション）を、最大25本のクラウドフローで分け合える仕組みです。それぞれのフローはソリューションに入っている必要があります。親フローを入れても、子フローは自動では入りません。子フローにも同じ容量を使わせるには、子フローを別に追加します。その分も25本に数えられます。

**デスクトップフローは対象外**です。PAD を呼び出すクラウドフローが多い組織では、クラウド側のライセンスの見直しに使える場合があります。

## PAD の新機能は

この回の記事には、PAD そのものの新機能は載っていませんでした。同じ時期の PAD の更新は、[2607]({{ '/2026/07/16/pad-2607-release/' | relative_url }}) と [2608]({{ '/2026/08/19/pad-2608-release/' | relative_url }}) の記事にあります。
