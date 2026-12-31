---
layout: post
title: "PAD の通信先まとめ　会社のファイアウォールで許可するドメイン"
date: 2027-01-01 08:15:00 +0900
categories: [docs]
summary: "マシンの登録やクラウドからの実行が会社のネットワークで止まるときに、情報システムの担当者へそのまま渡せるドメインの一覧です。最低限の4つと、用途ごとの表に分けました。"
sources:
  - title: "IP アドレスの構成（Microsoft Learn・英語、2026年12月1日更新）"
    url: "https://learn.microsoft.com/en-us/power-automate/ip-address-configuration"
    url_ja: "https://learn.microsoft.com/ja-jp/power-automate/ip-address-configuration"
  - title: "デスクトップ フローの実行のトラブルシューティング（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/troubleshoot"
  - title: "デスクトップ用 Power Automate のアーキテクチャ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/pad-architecture"
  - title: "直接接続のトラブルシューティング（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-direct-connectivity-issues"
  - title: "自動化したフロー、スケジュールしたフロー、インスタント フローの制限（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/limits-and-config"
  - title: "Power Platform のオンラインの要件（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/admin/online-requirements"
  - title: "無人でデスクトップ フローを実行する（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-unattended-desktop-flows"
  - title: "プロキシの設定（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/proxy-settings"
---

「マシンを登録できない」「クラウドフローから動かない」の原因が、会社のファイアウォールやプロキシのことがあります。許可が必要なドメインを、公式ドキュメントから用途ごとにまとめました。2027年1月1日に確認した内容で、政府機関向けと中国向けのクラウドは入れていません。

## まず確認する4つ

クラウドから PC のフローを動かすには、PC の Windows サービスが次の4つにつながる必要があります。

```
*.dynamics.com
*.servicebus.windows.net
*.gateway.prod.island.powerapps.com
*.api.powerplatform.com
```

`*.api.powerplatform.com` は 2.52 から必要になりました。古い資料をもとに許可している会社では、抜けていることがあります。

- **向き**：PC から外への通信だけです。外から PC へのポートを開ける必要はありません。
- **ポート**：443（HTTPS）です。

## 用途ごとの一覧

### フローを動かす PC

| ドメイン | 用途 |
|---|---|
| `*.servicebus.windows.net` | マシンとクラウドの接続 |
| `*.gateway.prod.island.powerapps.com` | マシンとクラウドの接続 |
| `*.api.powerplatform.com` | Power Platform の API。フローの中でクラウド コネクタを使うときも必須 |
| `*.dynamics.com` | Dataverse。カスタム アクションを使うときも必須 |
| `server.events.data.microsoft.com` | 利用状況の送信（欧州、中東、アフリカでは `emea.events.data.microsoft.com`） |
| `msedgedriver.azureedge.net`<br>`chromedriver.storage.googleapis.com` | Edge と Chrome を動かす WebDriver の入手 |

### インストールと更新（MSI 版）

| ドメイン | 用途 |
|---|---|
| `go.microsoft.com`<br>`download.microsoft.com` | 更新の確認と、インストーラーの入手 |
| `aka.ms`<br>`builds.dotnet.microsoft.com` | .NET の入手（PC に入っていないとき） |

公式の表では .NET 8 と書かれています。一方、インストールのページでは 2.69 以降は .NET 10 が必要とされています。**.NET 10 の入手先が同じかどうかは、公式の表からは分かりません。** 心配なときは、.NET 10 の Windows デスクトップ ランタイムを、**x64 と x86 の両方**とも先に入れておくと確実です。64ビットの PC でも x86 版が必要です。

Microsoft Store 版の入手先は、この表には載っていません。

### サインインとポータル

| ドメイン | 用途 |
|---|---|
| `login.microsoft.com`<br>`login.windows.net`<br>`login.microsoftonline.com`<br>`login.live.com`<br>`secure.aadcdn.microsoftonline-p.com` | サインイン |
| `graph.microsoft.com` | プロフィール写真などの利用者の情報 |
| `*.flow.microsoft.com`<br>`*.powerautomate.com`<br>`*.logic.azure.com` | Power Automate のサイト |
| `*.powerapps.com` | Power Apps のサイト |
| `*.azure-apim.net`<br>`*.azure-apihub.net` | コネクタ |
| `api.bap.microsoft.com`<br>`*.api.bap.microsoft.com`<br>`*.api.powerplatformusercontent.com` | Power Platform の API |
| `*.azureedge.net`<br>`*.azurefd.net` | サイトの画面の部品 |
| `*.blob.core.windows.net` | エクスポートしたフローの置き場所 |
| `login.partner.microsoftonline.cn` | PAD が、使うクラウドの種類を調べるための通信 |

最後の1つは中国のドメインですが、公式の共通の表に載っています。アンケート、先行機能の切り替え、メールの中のリンク、画面の上部や画像に使うドメインは、この表では省きました。ただし `config.edge.skype.com` は、Microsoft Entra ID のユーザー名とパスワードで、ネットワーク レベル認証（NLA）を使って無人実行するときに必要です。全部を許可したいときは[公式の一覧](https://learn.microsoft.com/ja-jp/power-automate/ip-address-configuration)を使ってください。このほか、Power Platform 全体の案内では、`*.cloud.microsoft`、`*.static.microsoft`、`*.usercontent.microsoft` も許可するよう求めています（[公式](https://learn.microsoft.com/en-us/power-platform/admin/online-requirements)）。

### ホスト型マシンを使うとき

上のフローを動かす PC と、インストールの一覧に、次を足します。

| ドメイン | 用途 |
|---|---|
| `go.microsoft.com` | 準備のときに PAD を入れる |
| `enterpriseregistration.windows.net`<br>`device.login.microsoftonline.com`<br>`login.microsoftonline.com` | Microsoft Entra への参加 |

自社の仮想ネットワークにつなぐ場合は、Windows 365 のネットワークの条件も必要です。

## `*.servicebus.windows.net` を丸ごと許可できないとき

代わりに、公式の一覧にある名前空間を1つずつ許可する方法があります。

- 公式の説明は「**すべて**の名前空間を許可する」です。日本の分だけで足りるとは書かれていません。
- 一覧は変わることがあるので、定期的に見直すよう案内されています。
- すでに登録したマシンなら、マシンランタイムの診断のレポートから、そのマシンが使っている2つの名前空間が分かります。その2つを許可する方法も認められています。このときは、公式のスクリプト（GetNamespaceInfo.ps1）で2つの名前空間のゲートウェイの DNS 名も調べ、すべて443番ポートで許可します。マシンを登録する前は、この方法は使えません。

## 許可したのに、つながらないとき

- **通信しているのは、サインインしている人ではありません。** 「Power Automate サービス」（`NT SERVICE\UIFlowService`）が通信します。人の認証で通すプロキシでは止まることがあります。
- **長くつながったままの通信を切る機器**があると、途中で切れます。WebSocket も許可します。
- **IP アドレスではなく、ドメイン名で許可します。** 公式の手順も、443番ポートで DNS 名を許可するようすすめています。
- **確かめ方**：PowerShell で `Test-NetConnection ドメイン名 -Port 443` を実行し、`TcpTestSucceeded` が `True` になるかを見ます。`*` の付いた名前はそのままでは試せないので、診断のレポートに出た名前を使います。
- PAD のコンソールの「ヘルプ」→「トラブルシューティング」にも、クラウドとの接続の診断があります。

プロキシの設定は[インストールの記事]({{ '/features/pad-features-install/' | relative_url }})と[管理の記事]({{ '/features/pad-features-admin/' | relative_url }})、登録のエラーは[マシンを登録できないとき]({{ '/errors/machine-registration-failed/' | relative_url }})にあります。

## 古い資料に出てくるもの

`ocsp.digicert.com`、`crl3.digicert.com` などの証明書の確認先（80番ポート）は、公式の表に「オンプレミス データ ゲートウェイで接続するときに必要」とあります。デスクトップフロー用のゲートウェイはもうサポートされていないので、今の方法でつなぐ場合の必須には入りません。

この記事は文書をまとめたもので、実際のファイアウォールで試したものではありません。
