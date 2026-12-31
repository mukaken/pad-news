---
layout: post
title: "コンピューターの登録中にエラーが発生しました"
date: 2026-12-25 17:11:00 +0900
group: run
categories: [errors]
summary: "権限、ネットワーク、時計のずれ、止まったサービス。エラーの文ごとに、最初に見る場所を分けます。"
messages:
  - "コンピューターの登録中にエラーが発生しました。コンピューターを登録するための十分なアクセス許可がありません。環境の管理者にお問い合わせください。"
  - "コンピューターの登録中にエラーが発生しました。インターネット接続を確認し、もう一度お試しください。問題が解決しない場合は、管理者にお問い合わせください。エラー コード …"
  - "コンピューターの登録中にエラーが発生しました。コンピューターの日時が正しく設定されていない可能性があります。"
  - "コンピューターの登録中にエラーが発生しました。Power Automate サービスが停止しました。サービスを再起動して、やり直してください。"
  - "コンピューターの登録中にエラーが発生しました。Power Automate が正しくインストールされていない可能性があります。[詳細] セクションの手順に従ってください。"
  - "Power Automate クラウド サービスへの接続中にエラーが発生しました。"
sources:
  - title: "コンピューターの登録の失敗（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/desktop-flow-machine-registration-troubleshooting"
  - title: "再起動のあとサービスが始まらない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/windows-services-not-start-after-restart"
  - title: "登録のときの一時プロファイルのエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/temporary-profile-error-machine-registration"
---

クラウドからフローを動かすには、パソコンを Power Automate に登録します。その登録で止まったときのエラーです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- コンピューターの登録中にエラーが発生しました。コンピューターを登録するための十分なアクセス許可がありません。環境の管理者にお問い合わせください。
- コンピューターの登録中にエラーが発生しました。インターネット接続を確認し、もう一度お試しください。問題が解決しない場合は、管理者にお問い合わせください。エラー コード …
- コンピューターの登録中にエラーが発生しました。コンピューターの日時が正しく設定されていない可能性があります。
- コンピューターの登録中にエラーが発生しました。Power Automate サービスが停止しました。サービスを再起動して、やり直してください。
- コンピューターの登録中にエラーが発生しました。Power Automate が正しくインストールされていない可能性があります。\[詳細\] セクションの手順に従ってください。
- Power Automate クラウド サービスへの接続中にエラーが発生しました。

## 考えられる原因と直し方

1. **「十分なアクセス許可がありません」。** 環境の管理者に、コンピューターを登録できる役割を付けてもらいます。〔アプリの案内〕
2. **「インターネット接続を確認し」「接続中にエラー」。** 会社のネットワークが、`*.dynamics.com`、`*.servicebus.windows.net`、`*.gateway.prod.island.powerapps.com` への通信を許しているかを、管理者に確かめます。2.52 以降は `*.api.powerplatform.com` も必要です。ほかの通信先は[通信先のまとめ]({{ '/2027/01/01/pad-network-endpoints/' | relative_url }})にあります。プロキシを使う会社では、ランタイム アプリの側にも設定が要ります。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/desktop-flow-machine-registration-troubleshooting)〕
   - ブラウザーではつながるのに登録できないことがあります。登録は、自分のユーザーではなく「Power Automate サービス」のアカウントで通信するためです。このアカウントが外に通信できないときは、ランタイム アプリの「トラブルシューティング」にある「サービス アカウント」で、通信できるアカウントに変えます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/desktop-flow-machine-registration-troubleshooting)〕
3. **「日時が正しく設定されていない」。** Windows の［設定］→［時刻と言語］で、時刻を自動で合わせます。〔アプリの案内〕
4. **「サービスが停止しました」。** Windows の「サービス」を開き、Power Automate service（正式な名前は UIFlowService）を開始します。Windows の更新のあとは、自動で始まらないことがあります。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/windows-services-not-start-after-restart)・アプリの案内〕
5. **「正しくインストールされていない」。** 前の入れ方の残りが原因です。公式ページに、消してから入れ直す手順があります。レジストリを変えるので、管理者と行います。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/temporary-profile-error-machine-registration)〕
6. **「クラウド プロセスが Dataverse で非アクティブ化されています」。** 登録に使う `RegisterFlowMachine` という処理が、環境の側で止まっています。環境の管理者に、Dataverse でこの処理を有効に戻してもらいます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/verify-dataverse-process-registerflowmachine)〕

## 関連するエラー

- [空いているコンピューターがない（NoCandidateMachine）]({{ '/errors/queue-no-machine/' | relative_url }})
- [資格情報のエラー（WindowsIdentityIncorrect）]({{ '/errors/credentials-invalid/' | relative_url }})
- [サインイン中にエラーが発生しました]({{ '/errors/sign-in-error/' | relative_url }})

## 関連する機能の記事

- [PADの機能一覧　マシン・資格情報・接続]({{ '/features/pad-features-machines/' | relative_url }})
- [PADの機能一覧　管理者向けの設定]({{ '/features/pad-features-admin/' | relative_url }})
