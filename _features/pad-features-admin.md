---
layout: post
title: "PADの機能一覧　管理者向けの設定・データ損失防止・ALM"
date: 2026-12-24 11:39:00 +0900
group: functions
categories: [features]
summary: "会社で PAD を配るときに使う、利用の制限、レジストリの設定、データ損失防止、役割、開発から本番への移し方をまとめました。"
sources:
  - title: "ガバナンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/governance"
  - title: "データ損失防止（DLP）（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/data-loss-prevention"
  - title: "セキュリティロール（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/desktop-flows-security"
  - title: "Power Automate の v2 スキーマ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/schema"
  - title: "診断データの収集（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/diagnostic-data"
  - title: "ALM の概要（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/alm/alm-intro"
  - title: "ソリューションでのフロー作成（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/alm/alm-solution"
  - title: "変更の比較（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/alm/alm-diff"
  - title: "サービスプリンシパルでの接続（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/alm/alm-connection"
  - title: "v2 スキーマの ALM（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/alm-schema"
  - title: "ログの設定（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/configure-desktop-flow-logs"
---

## 管理者が決められること

レジストリ（グループポリシーで配れます）で、次のことを設定できます。

**使う人とサインイン**

- 個人の Microsoft アカウント、ライセンスのない職場アカウント、すべての職場アカウントでのサインインを禁止する
- 組織の切り替えを許すかどうかを決める
- 予備のサインイン方法を Windows のアカウント管理（WAM）にする
- 接続する地域を決める
- 失効した証明書の確認の厳しさを決める

**更新と起動**

- 使う人による手動の更新を止める
- 自動起動の設定を変えられないようにする
- マシンランタイムのサービスのアカウントを、更新のあとも残す

**ネットワーク**

- プロキシサーバーを指定する、使わない、特定のアドレスだけ除く
- プロキシの認証に、今のユーザーか Windows の資格情報を使う

**ログと記録**

- エラーのときのスクリーンショットを撮らない
- アクションのログをクラウドに送らない
- デザイナーでの実行のログを PC に残す
- 実行の詳細やログのファイルを消さずに残す
- ログのファイルの置き場所を変える
- 詳細ログのオンとオフを決める
- 任意の診断データを送るかどうかを決める
- 動画ログのオンとオフ、字幕、長さ、保存先を決める

**実行と機能**

- 通知の出し方を決める
- URL やショートカットからの実行で、確認の画面を必ず出す、または実行そのものを禁止する
- 共有されたフローを初めて動かすときの確認を外す
- クラウドコネクタを含むフローの実行を止める
- サンプルの一覧や開発者ツールを隠す
- ネットワーク上のパス（UNC パス）をアクションで使えなくする
- 管理者権限が必要な操作を、クラウドからの実行でもできるようにする（オンにすると、必要なアクションだけでなく、実行の仕組み全体が管理者権限で動きます）
- 管理者権限で動くアプリを操作できるようにする（UI アクセス）

**マシンの登録**

- ほかのテナントへの登録や、登録の切り替えを許す

レジストリ以外では、AppLocker で PAD の起動そのものを制限できます。Copilot の回答機能やフィードバックは、管理センターやテナントの設定で止められます。

## データ損失防止（DLP）

{% include plan-line.html plan="unclear" text="公式ページでは、Premium などで使うマネージド環境の機能に挙げられています。無料版の環境で使えるかは書かれていません。" %}

使ってよいアクションを、会社の決まりとして設定します。

- アクションのグループを「業務」と「業務以外」に分けると、1つのフローで混ぜて使えなくなります。
- 特定のアクションを禁止できます。
- ブラウザー、デスクトップアプリ、HTTP のアクションで、操作してよい相手を絞れます。

違反したフローは停止され、違反したアクションを消したり無効にしたりして直すまで動きません。そのフローを使うクラウドフローも止まります。直したあとは、クラウドフローでデスクトップフローを選び直し、クラウドフローがオンに戻っているかを確かめます。「Desktop フローを実行」で呼び出す子フローの違反までは調べられません。

## 役割（セキュリティロール）

- **Environment Maker**：フローや接続を作れます。
- **Desktop Flows Machine Owner**：マシンとグループを管理します。
- **Desktop Flows Machine User**：共有されたフローやマシンを使うだけの役割です。
- **Desktop Flows Machine User Can Share**：使うことに加えて、自分に共有されたマシンを、ほかの人にも共有できます。
- **Desktop Flows Machine Configuration Admin**：ホスト型 RPA で使う仮想マシンのイメージ（VM イメージ）と仮想ネットワークを管理します。

## 保存形式（v2 スキーマ）

デスクトップフローを Dataverse に保存する、いまの標準の形です。2024年10月1日から既定になり、古い v1 は非推奨です。2.29 以降が必要です。容量を節約でき、タグ、バージョン管理、UI 要素コレクションなどの機能に必要です。v2 だけの機能を使ったフローは、v1 には戻せません。フローの定義は1,600万文字までで、超えると保存できません。大きなデータは変数の既定値などに直接入れず、入力変数で渡すか、フローを子フローに分けます。

## 開発から本番へ（ALM）

{% include plan-line.html plan="paid" text="複数の環境の使い分けに、Premium が必要です。" %}

フローをソリューションにまとめて、開発、テスト、本番の環境に移します。

- クラウドフロー、デスクトップフロー、接続参照を同じソリューションに入れます。
- 本番へは、マネージド ソリューションで移すことがすすめられています。書き出す前に、ソリューションの中のフローのメニューで「高度」→「必須オブジェクトを追加」（Add required objects）を選ぶと、部品の入れ忘れを防げます。
- Azure DevOps のパイプラインで、書き出し、変更の記録、本番への配置を自動化できます。
- フローの定義は文字のファイルなので、前との違いを比べられます。
- 人のアカウントの代わりに、サービスプリンシパルで接続を作る方法もあります。ポータルからは作れず、Web API を使います。

デスクトップフローの共有や権限は、[コンソールの記事]({{ '/features/pad-features-console/' | relative_url }})もご覧ください。

## 関連するエラー

- [ポリシーによってブロックされています]({{ '/errors/policy-blocked/' | relative_url }})
- [フローを保存できない、作れない、一覧に出ない]({{ '/errors/save-create-error/' | relative_url }})
