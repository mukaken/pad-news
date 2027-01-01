---
layout: post
title: "PADの機能一覧　インストール・更新・ブラウザー拡張機能"
date: 2026-12-24 11:27:00 +0900
group: functions
categories: [features]
summary: "2つの入れ方の違い、自動更新、まとめて入れる方法、ブラウザー拡張機能と WebDriver の準備をまとめました。"
sources:
  - title: "インストール（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/install"
  - title: "サイレントインストール（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/install-silently"
  - title: "自動更新（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/auto-update"
  - title: "ブラウザー拡張機能のインストール（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/install-browser-extensions"
  - title: "Manifest V3 への移行（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/manifest"
  - title: "更新と、以前のバージョンの扱い（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/update_power_automate"
  - title: "プロキシの設定（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/proxy-settings"
  - title: "管理者権限での実行（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/run-power-automate-elevated-rights"
  - title: "UI アクセスの有効化（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/enable-ui-access"
---

## 2つの入れ方

| | インストーラー版（MSI） | Microsoft Store 版 |
|---|---|---|
| 管理者権限 | 必要 | 不要 |
| 更新 | 手動。2.54 以降は設定すれば自動 | 自動 |
| クラウドから動かすためのマシンランタイム | 一緒に入れられる | 別に入れる |
| まとめて入れるサイレントインストール | できる | できない |
| 向いている使い方 | 会社で管理する PC | 個人の PC |

両方を同時に入れることはできません。切り替えるときは、先に片方を削除します。インストーラー版は 2.69 から .NET 10 のランタイムが必要で、なければ自動でダウンロードされます。

## 自動更新

インストーラー版には2種類の自動更新があります。

- **通常の自動更新**：新しいバージョンを、PC が空いているときに入れます。既定ではオフで、レジストリで有効にします。
- **緊急の自動更新**：重大なセキュリティの問題や不具合の修正を届けます。既定でオンです。

マシンの登録がないとき、フローの実行中、サービスのアカウントを変えているとき（2.69 からの設定で対応可）などは更新されません。コンソールの設定からも、最新かどうかを確認できます。

## サイレントインストール

管理者として開いたコマンドプロンプトで、インストーラーに `-Silent -Install -ACCEPTEULA` を付けて実行すると、画面の操作なしで入れられます。`-ACCEPTEULA` は使用条件に同意するという意味です。入れる場所やショートカットの有無も指定できます。

## ブラウザー拡張機能

Edge、Chrome、Firefox を操作するには、Power Automate の拡張機能を入れます。デザイナーの「ツール」→「ブラウザー拡張機能」からも入れられます。

- Edge と Chrome では、バックグラウンドでアプリを動かし続ける設定をオフにするよう案内されています。
- 2.27 以降は、新しい仕組み（Manifest V3）の拡張機能を使います。古い拡張機能は「Legacy」と付いたものです。
- 「Web ページで JavaScript 関数を実行」は、会社のポリシーなどでブラウザーの開発者ツールが無効にされていると動きません。Firefox では使えません。

## WebDriver

拡張機能の代わりに、WebDriver でもブラウザーを操作できます。ブラウザーのバージョンに合う64ビット版を、公式の案内にあるフォルダーに置きます。フローが起動したブラウザーだけを操作でき、手で開いたブラウザーには接続できません。

## そのほかの準備

- **プロキシ**：何もしなければ、Windows のプロキシの設定に従います。別のプロキシを使う、プロキシを使わない、といった設定は、4つの設定ファイルかレジストリで決めます。レジストリにプロキシの設定が1つでもあると、設定ファイルは無視されます。
- **ファイアウォール**：許可が必要なドメインは、[PAD の通信先まとめ]({{ '/2027/01/01/pad-network-endpoints/' | relative_url }})にあります。
- **管理者としての実行**：管理者権限で動くアプリや、守られたフォルダーを扱うときは、Power Automate も管理者として起動します。ただし、この方法はクラウドフローから動かすときには効きません。2.68 からは、レジストリの設定（UI アクセス）で、管理者として起動しなくても、管理者権限で動くアプリを操作できます。この設定のときは、そうしたアプリの部品を Ctrl と左クリックではうまく取り込めないので、「ツール」の「UI 要素を調査する」から取り込みます。2.72 からは、フローを管理者の権限で動かす設定もあります。どちらも既定ではオフです。

## 関連するエラー

- [インストールや更新ができない]({{ '/errors/install-update-error/' | relative_url }})
- [Power Automate が起動しない、通信エラーになる]({{ '/errors/app-communication-error/' | relative_url }})
- [ブラウザーとの通信が失敗しました（拡張機能のエラー）]({{ '/errors/browser-extension/' | relative_url }})
- [ブラウザーを制御することができませんでした]({{ '/errors/browser-control-failed/' | relative_url }})
- [より新しい Power Automate で生成されたフローです]({{ '/errors/newer-version-flow/' | relative_url }})
