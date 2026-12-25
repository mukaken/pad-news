---
layout: post
title: "フローの開始に失敗しました"
date: 2026-12-25 17:08:00 +0900
group: run
categories: [errors]
summary: "もう動いている、壊れた一時ファイルがある、アクションの一部が読み込めない。実行ボタンを押しても始まらないときの見方です。"
messages:
  - "フローの開始に失敗しました"
  - "ロボットの初期化に失敗しました。このフローには処理中のアクティブな実行が既に存在します。"
  - "デスクトップ フロー モジュールの初期化中にエラーが発生しました。"
sources:
  - title: "キャッシュが原因の失敗（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/binary-caching-issues"
  - title: "アクションが使えない、見えない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/actions-not-available"
---

最初のアクションに進む前に止まったときのエラーです。フローの中身よりも、実行の準備のほうに原因があります。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。

- フローの開始に失敗しました
- ロボットの初期化に失敗しました。このフローには処理中のアクティブな実行が既に存在します。
- デスクトップ フロー モジュールの初期化中にエラーが発生しました。

## 考えられる原因と直し方

1. **同じフローが、もう動いている。** 前の実行が、見えない画面で待っていることがあります。コンソールの状態を見て、動いていれば止めます。〔アプリの案内・補足〕
2. **一時的な不調。** PAD を通知領域のアイコンから終了し、開き直します。だめなら、パソコンを再起動します。〔補足〕
3. **一時ファイルが壊れている。** クラウドから動かしたときだけ失敗し、ファイルの競合や破損のエラーが出るなら、キャッシュを消します。場所は、Power Automate サービスを動かすアカウントによって違います。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/binary-caching-issues)〕
   - 最初の設定のままなら `C:\Windows\ServiceProfiles\UIFlowService\AppData\Local\Cache` の `storage` と `metadata` を消し、Windows の「サービス」で Power Automate service（正式な名前は UIFlowService）を再起動します。
4. **アクションの一部が見当たらない。** 会社のネットワークが、証明書を確かめる接続先を止めていると、アクションが読み込まれないことがあります。公式ページに、許可する接続先の一覧があります。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/actions-not-available)〕
5. **DLP ポリシーに合わなくなった。** 管理者が決まりを変えると、昨日まで動いたフローが始まらなくなることがあります。[ポリシーによってブロックされています]({{ '/errors/policy-blocked/' | relative_url }})を見てください。〔補足〕

## 関連するエラー

- [「Desktop フローを実行」で呼び出したフローのエラー]({{ '/errors/child-flow-failed/' | relative_url }})
- [Power Automate が起動しない、通信エラーになる]({{ '/errors/app-communication-error/' | relative_url }})
- [クラウドから動かしたときの英語のエラー コード一覧]({{ '/errors/desktop-flow-codes/' | relative_url }})

## 関連する機能の記事

- [PADの機能一覧　フローの実行方法]({{ '/features/pad-features-run/' | relative_url }})
