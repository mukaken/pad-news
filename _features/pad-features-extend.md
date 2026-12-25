---
layout: post
title: "PADの機能一覧　カスタムアクションと拡張"
date: 2026-12-24 11:38:00 +0900
group: functions
categories: [features]
summary: "自分たちでアクションを作って配る方法と、コネクタの追加、Dynamics 365 向けのひな形、移行の道具を紹介します。"
sources:
  - title: "カスタムアクション（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/custom-actions"
  - title: "カスタムアクションの作成（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-custom-actions"
  - title: "カスタムアクションのアップロード（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/upload-custom-actions"
  - title: "カスタムアクションの使用（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/use-custom-actions"
  - title: "資産ライブラリ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/assets-library"
  - title: "コネクタのアクションの使用（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/use-connector-actions"
  - title: "コネクタを含むフローの共有（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/share-desktop-flows-that-contain-connector-actions"
  - title: "Softomotive 製品からの移行（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/softomotive-migrator"
  - title: "Dynamics 365 の RPA テンプレート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/dynamics365-rpa-overview"
  - title: "Dynamics 365 Supply Chain Management（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/dynamics365-scm-rpa"
  - title: "Dynamics 365 Finance（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/dynamics365-fin-rpa"
  - title: "Dynamics 365 Customer Service（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/dynamics365-cs-rpa"
---

## カスタムアクション

標準にないアクションを C# で作り、組織の中で配れます。社内システムの操作や、何度も使う処理を1つのアクションにまとめるときに向いています。

### 作る

1. Visual Studio で .NET Framework 4.7.2 のクラスライブラリを作り、公式の Actions SDK を入れます。
2. アクションの入力、出力、動きを書きます。
3. 表示する名前と説明を付けます。
4. 作った DLL と、それが使うほかの DLL のすべてに、組織が信頼する証明書で署名します。
5. 公式の PowerShell スクリプトで .cab ファイルにまとめ、これにも署名します。

### 配る

Power Automate ポータルの「データ」→「カスタム アクション」からアップロードします。アップロードする人と共同所有者には、「Desktop Flow Module Developer」のロールが必要です。1つのグループの大きさは 30MB までです。使う人ごとに、使うだけ、使って共有できる、共同所有者、の権限を選べます。

### 使う

デザイナーの「資産ライブラリ」で追加すると、アクションペインに出てきます。証明書は、フローを作る PC にも動かす PC にも、「信頼されたルート証明機関」に入れておきます。プレミアムのライセンスと 2.32 以降が必要です。カスタムアクションを使うフローは、ソリューションで別の環境へ移す仕組み（ALM）に完全には対応していません。

## コネクタを足す

資産ライブラリの「コネクタ」から、クラウドのサービスのアクションを足せます。コネクタを使うフローを共有しても、接続までは共有されません。実行だけのユーザーは、その人自身の接続で、コンソールから動かします。クラウドフローからは動かせません。共同所有者には、自分の接続をフローに埋め込んで使ってもらうこともできます。くわしくは[クラウドコネクタの記事]({{ '/features/pad-actions-cloud-custom/' | relative_url }})へ。

## Dynamics 365 向けのひな形

Microsoft が、Dynamics 365 の仕事を自動化するソリューションを用意しています。

- **Supply Chain Management**：品質注文（品質検査の指示）の作成
- **Finance**：締めのレポートの作成
- **Customer Service**：問い合わせてきた顧客の本人確認

## Softomotive 製品からの移行

以前の WinAutomation や ProcessRobot のフローを、デスクトップフローに変える道具です。2023年11月に非推奨になりました。プレビューのままで、古い保存形式（v1 スキーマ）の環境でないと正しく動きません。
