---
layout: post
title: "PADの機能一覧　マシン・ホスト型 RPA・資格情報・接続"
date: 2026-12-24 11:36:00 +0900
group: functions
categories: [features]
summary: "クラウドからフローを動かす PC の登録とまとめ方、PC を用意しないホスト型、パスワードの預け方、接続の種類をまとめました。"
sources:
  - title: "マシンの管理（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/manage-machines"
  - title: "マシンのサイレント登録（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/machines-silent-registration"
  - title: "マシングループの管理（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/manage-machine-groups"
  - title: "マシングループの証明書の更新（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/machine-group-certificates"
  - title: "ホスト型 RPA の概要（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/hosted-rpa-overview"
  - title: "ホスト型マシン（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/hosted-machines"
  - title: "ホスト型マシングループ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/hosted-machine-groups"
  - title: "ホスト型 RPA のベストプラクティスと FAQ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/hosted-rpa-faq"
  - title: "Azure Key Vault の資格情報（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-azurekeyvault-credential"
  - title: "CyberArk の資格情報（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-cyberark-credential"
  - title: "証明書による認証（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/configure-certificate-based-auth"
  - title: "マシンマッピング（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-machine-mapping"
  - title: "ユーザーマッピング（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-user-mapping"
  - title: "デスクトップフローの接続（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/desktop-flow-connections"
  - title: "サインイン接続のテナントの許可（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/allowlist-tenant-for-connect-with-sign-in-and-registration"
---

クラウドからフローを動かすための準備です。会社で本格的に使うときの機能で、多くは有料です。

## マシン

フローを動かす PC やサーバーのことです。「Power Automate マシンランタイム」のアプリでサインインすると登録されます。

- Windows Home は登録できません。
- 1台のマシンがクラウドからのフローを動かせるのは、一度に1つの環境だけです。
- 共有するときは、相手の権限を共同所有者とユーザーから選びます。
- **メンテナンスモード**：作業の間、新しい実行を止めます。
- **サイレント登録**：多くの PC を、コマンドでまとめて登録できます。

## マシングループ

複数のマシンをまとめて、空いているものにフローを振り分けます。混み合う時間があるときや、1台が止まっても続けたいときに使います。安全な接続のための証明書は自動で更新されます。期限は5年で、切れる前の6か月の間に、少なくとも1回はマシンをオンラインにしておく必要があります。

## ホスト型 RPA

PC を用意せず、Microsoft のクラウドにある Windows で動かします。Power Automate Hosted Process のライセンスが必要です。日本では東日本リージョンに対応しています。

- **ホスト型マシン**：1台ずつ使う仮想の PC です。フローを作るのにも、有人と無人の実行にも使えます。
- **ホスト型マシングループ**：無人実行専用です。待っているフローの数に合わせて、台数が自動で増減します。1つのグループは50台までです。

## 資格情報

ユーザー名とパスワードを、フローに直接書かずに使う仕組みです。

- **Azure Key Vault**：Azure の金庫に置いた秘密を使います。
- **CyberArk**：CyberArk に置いた秘密を使います。
- **証明書による認証**：多要素認証が必要な会社で、Windows へのサインインに証明書を使います。
- **マシンマッピング**：動かすマシンによって、使うアカウントを切り替えます。2.50 以降が必要です。
- **ユーザーマッピング**：フローを動かす人によって、アプリへのサインインに使うアカウントを切り替えます。2.71 以降が必要で、2611 で一般提供になりました。

証明書による認証とマシンマッピングは、クラウドフローからの接続で使います。Azure Key Vault、CyberArk、ユーザーマッピングの資格情報は、フローの中で「認証情報の取得」アクションを使って取り出せます。[暗号化・資格情報の記事]({{ '/features/pad-actions-security-environment/' | relative_url }})で紹介しています。

## 接続

クラウドフローがマシンにつなぐための設定です。

- **ユーザー名とパスワード**：Windows のアカウントを入力するか、資格情報を選びます。
- **サインインで接続**：Microsoft Entra ID のアカウントでサインインします。有人実行だけで使えます。社内の Active Directory だけに参加している PC では、使うテナントを先に許可しておきます。
