---
layout: post
title: "PADの機能一覧まとめ　全機能と463個のアクション"
date: 2026-12-24 11:25:00 +0900
group: index
categories: [features]
summary: "Power Automate for desktop の機能と、公式一覧にある56グループ・463個のアクションを、全部の記事への入口としてまとめました。"
sources:
  - title: "アクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference"
  - title: "デスクトップフローの紹介（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction"
---

Power Automate for desktop（PAD）でできることを、公式ドキュメントの一覧に沿って全部まとめました。知りたいところから読んでください。2026年12月にまとめた内容です。

## 機能から探す

- [全体像・アカウント別の違い・動作環境]({{ '/features/pad-features-overview/' | relative_url }})
- [インストール・更新・ブラウザー拡張機能]({{ '/features/pad-features-install/' | relative_url }})
- [コンソール]({{ '/features/pad-features-console/' | relative_url }})
- [フローデザイナー]({{ '/features/pad-features-designer/' | relative_url }})
- [レコーダーと、アプリ・Web・仮想デスクトップの自動化]({{ '/features/pad-features-recorder/' | relative_url }})
- [UI 要素・セレクター・画像]({{ '/features/pad-features-ui-elements/' | relative_url }})
- [変数・データ型・式・Power Fx]({{ '/features/pad-features-variables/' | relative_url }})
- [エラー処理・デバッグ・テスト]({{ '/features/pad-features-debug-test/' | relative_url }})
- [Copilot と AI の機能]({{ '/features/pad-features-copilot/' | relative_url }})
- [フローの実行方法]({{ '/features/pad-features-run/' | relative_url }})
- [マシン・ホスト型 RPA・資格情報・接続]({{ '/features/pad-features-machines/' | relative_url }})
- [作業キューと実行の監視]({{ '/features/pad-features-work-queue-monitor/' | relative_url }})
- [カスタムアクションと拡張]({{ '/features/pad-features-extend/' | relative_url }})
- [管理者向けの設定・データ損失防止・ALM]({{ '/features/pad-features-admin/' | relative_url }})

## アクションから探す

公式のアクション一覧には、左の目次だけに出ているものを含めて56のグループがあり、アクションは全部で463個です。近いグループは1つの記事にまとめています。

| 記事 | グループ | アクション |
|---|---|---|
| [変数（数値・リスト・データテーブル・JSON）]({{ '/features/pad-actions-variables/' | relative_url }}) | 変数（36） | 36 |
| [条件・ループ・フローコントロール・フローの実行]({{ '/features/pad-actions-flow-control/' | relative_url }}) | 条件（6）、ループ（5）、フロー コントロール（14）、フローを実行する（1） | 26 |
| [システム・ワークステーション・Windowsサービス]({{ '/features/pad-actions-system/' | relative_url }}) | システム（8）、ワークステーション（13）、Windows サービス（6） | 27 |
| [スクリプト・CMDセッション・ターミナル エミュレーション]({{ '/features/pad-actions-scripting/' | relative_url }}) | スクリプト（6）、CMD セッション（5）、ターミナル エミュレーション（8） | 19 |
| [ファイル・フォルダー・圧縮]({{ '/features/pad-actions-file-folder/' | relative_url }}) | ファイル（16）、フォルダー（10）、圧縮（2） | 28 |
| [UI オートメーションとトリガー]({{ '/features/pad-actions-ui-automation/' | relative_url }}) | UI オートメーション（33）、トリガー（1） | 34 |
| [ブラウザー自動化と HTTP]({{ '/features/pad-actions-browser-http/' | relative_url }}) | ブラウザー自動化（23）、HTTP（3） | 26 |
| [Excel（41個）]({{ '/features/pad-actions-excel/' | relative_url }}) | Excel（41） | 41 |
| [Word・PowerPoint・Access・データベース]({{ '/features/pad-actions-word-access-database/' | relative_url }}) | Word（8）、Access（5）、データベース（3） | 16 |
| [メール（IMAP/SMTP・Outlook・Exchange Server）]({{ '/features/pad-actions-mail/' | relative_url }}) | メール（3）、Outlook（7）、Exchange Server（4） | 14 |
| [メッセージ ボックス・マウスとキーボード・クリップボード]({{ '/features/pad-actions-dialog-mouse-clipboard/' | relative_url }}) | メッセージ ボックス（7）、マウスとキーボード（13）、クリップボード（3） | 23 |
| [テキストと日時]({{ '/features/pad-actions-text-datetime/' | relative_url }}) | テキスト（19）、日時（3） | 22 |
| [PDF と OCR]({{ '/features/pad-actions-pdf-ocr/' | relative_url }}) | PDF（5）、OCR（3） | 8 |
| [暗号化・資格情報・環境変数]({{ '/features/pad-actions-security-environment/' | relative_url }}) | 暗号化（8）、PGP 暗号化（2）、CyberArk（1）、Power Automate シークレット変数（1）、Power Automate 環境（4） | 16 |
| [XML と FTP]({{ '/features/pad-actions-xml-ftp/' | relative_url }}) | XML（10）、FTP（15） | 25 |
| [Active Directory・AWS・Azure]({{ '/features/pad-actions-ad-aws-azure/' | relative_url }}) | Active Directory（15）、AWS（15）、Azure（20） | 50 |
| [AI Builder・ローカル LLM・コグニティブ]({{ '/features/pad-actions-ai/' | relative_url }}) | AI Builder（7）、Google コグニティブ（9）、IBM コグニティブ（5）、Microsoft コグニティブ（8）、コグニティブ（概要） | 29 |
| [SAP 自動化]({{ '/features/pad-actions-sap/' | relative_url }}) | SAP 自動化（11） | 11 |
| [作業キュー・ログ・テスト]({{ '/features/pad-actions-workqueue-log-test/' | relative_url }}) | 作業キュー（7）、ログ（1）、テスト（3） | 11 |
| [クラウドコネクタ・Power Apps・カスタムアクション]({{ '/features/pad-actions-cloud-custom/' | relative_url }}) | クラウドコネクタ、SharePoint、Office 365 Outlook、Power Platform（1）、カスタムアクション | 1 |

56グループのうち、案内だけでアクションがない「Cognitive actions overview」、使える操作がコネクタごとに違うクラウドコネクタ、SharePoint、Office 365 Outlook、そして自分たちで作るカスタムアクションは、個数に入れていません。

## 公式の一覧にまだ載っていないアクション

リリースノートで追加が発表され、公式のアクション一覧にはまだ見当たらないものが17個あります。関係する記事の中で「公式リファレンスにまだ載っていない」と書いて紹介しています。

- [変数（数値・リスト・データテーブル・JSON）]({{ '/features/pad-actions-variables/' | relative_url }})：フィルター リスト（Filter list）、Power Fx 式を実行する（Evaluate Power Fx expression）
- [UI オートメーションとトリガー]({{ '/features/pad-actions-ui-automation/' | relative_url }})：UI コントロールを取得（Get UI control）、仮想デスクトップが使用可能な場合（If virtual desktop available）、仮想デスクトップを待機する（Wait for virtual desktop）
- [ブラウザー自動化と HTTP]({{ '/features/pad-actions-browser-http/' | relative_url }})：Web コントロールを取得（Get web control）
- [Word・PowerPoint・Access・データベース]({{ '/features/pad-actions-word-access-database/' | relative_url }})：Launch PowerPoint、Attach to running PowerPoint、Add slide to PowerPoint、Delete slide from PowerPoint、Copy and paste slide in PowerPoint、Move PowerPoint slide、Read from PowerPoint、Write to PowerPoint、Save PowerPoint、Close PowerPoint
- [AI Builder・ローカル LLM・コグニティブ]({{ '/features/pad-actions-ai/' | relative_url }})：Invoke Local LLM

## 名前の書き方

- アクションの日本語名は、日本語版アプリ（2612）の表示に合わせています。
- かっこ内の英語は、公式ドキュメントの英語名です。
- 日本語の表示名を確認できなかったものは、英語名だけを書いています。
- Learn の日本語ページは機械翻訳のため、アプリの表示と名前が違うことがあります。

## やりたいことから探す

公式のハウツー記事を目的別に並べた[リンク集]({{ '/features/pad-howto-links/' | relative_url }})もあります。

## 関連するレシピ

- [逆引きレシピの一覧]({{ '/recipes/' | relative_url }})

## 関連するエラー

- [エラー逆引き集の一覧]({{ '/errors/' | relative_url }})
