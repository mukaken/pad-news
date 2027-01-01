---
layout: post
title: "PADのアクション一覧　クラウドコネクタ・Power Apps・カスタムアクション"
date: 2026-12-24 12:00:00 +0900
group: actions
categories: [features]
summary: "SharePoint や Teams などのクラウドコネクタ、Power Apps の呼び出し、自分たちで作るカスタムアクションを紹介します。"
sources:
  - title: "クラウドコネクタのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/cloudconnectors"
  - title: "SharePointのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/sharepoint"
  - title: "Office 365 Outlookのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/office365outlook"
  - title: "Power Platformのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/power-platform"
  - title: "カスタムアクションのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/custommodule"
  - title: "資産ライブラリ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/assets-library"
---

デスクトップフローの中から、クラウドのサービスや Power Apps を直接使うためのグループです。

## クラウドコネクタ（Cloud connectors）

{% include plan-line.html plan="mixed" text="標準のコネクタは無料版で使えます。プレミアムのコネクタには Premium が必要です。" %}

クラウドフローと同じコネクタを、デスクトップフローのアクションとして使えます。別にクラウドフローを作る必要はありません。公式のページでは、次の11個が最初から並ぶコネクタとされています。

- Microsoft Dataverse
- SharePoint
- Excel Online (Business)
- Microsoft Forms
- Microsoft Teams
- Office 365 Outlook
- OneDrive
- OneDrive for work or school（OneDrive for Business）
- OneNote (Business)
- RSS
- Word Online (Business)

そのあとのリリースノートでは、Microsoft Copilot Studio と標準の承認（Standard approvals）が加わり、OneDrive と RSS が外れたとされています。外れたものやほかのコネクタは、デザイナーの「資産ライブラリ」から足せます。並ぶのは Power Automate で公開されているコネクタで、自分たちで作ったカスタム コネクタは含まれません。

プレミアムのコネクタには、有人 RPA のライセンス（Power Automate Premium）が必要です。無料の職場または学校アカウントで使えるのは、標準のコネクタだけです。上の11個では、Microsoft Dataverse と Word Online (Business) がプレミアムです。

コネクタを使うフローをクラウドから動かすには、フローが Power Automate v2 スキーマであることが必要です。共有しているフローなら、接続参照もすべてフローに埋め込んでおきます。

ファイルを渡すときは「ファイルをバイナリ データに変換」で変換してから渡します。受け取ったファイルは「バイナリ データをファイルに変換」で保存します。

### Dataverse

{% include plan-line.html plan="paid" text="プレミアムのコネクタです。" %}

使える操作は11個です。

- 行の追加（Add a new row to selected environment）
- 行の更新（Update a row in selected environment）
- 行の削除（Delete a row from selected environment）
- ID を指定した行の取得（Get a row by ID from selected environment）
- 行の一覧（List rows from selected environment）
- 行の関連付け（Relate rows in selected environment）
- 行の関連付けの解除（Unrelate rows in selected environment）
- ファイルや画像のアップロード（Upload a file or an image to selected environment）
- ファイルや画像のダウンロード（Download a file or an image from selected environment）
- バインドされたアクションの実行（Perform a bound action in selected environment）
- バインドされていないアクションの実行（Perform an unbound action in selected environment）

### SharePoint

{% include plan-line.html plan="free" text="標準のコネクタです。職場または学校アカウントが必要です。" %}

公式のページでは、フォルダーのダウンロードとファイルのアップロードを例に、次の操作が紹介されています。

- パスからフォルダーの情報を取得（Get folder metadata using path）
- フォルダーの一覧（List folder）
- パスからファイルの中身を取得（Get file content using path）
- ファイルの作成（Create file）

### Office 365 Outlook

{% include plan-line.html plan="free" text="標準のコネクタです。職場または学校アカウントが必要です。" %}

公式のページでは「メールの送信（Send an email (V2)）」で、添付ファイルを送る方法が紹介されています。添付するファイルは、先にバイナリデータに変換します。

SharePoint と Office 365 Outlook には、ほかにも多くの操作があります。全部の一覧は、Learn のコネクタのページにあります。

## Power Platform

{% include plan-line.html plan="unclear" text="同じ環境で Power Apps を使えることが条件です。料金の条件は、公式ページに書かれていません。" %}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。押すと大きく表示できます。

- **Run Power App**：デスクトップフローから Power Apps のアプリを開きます。アプリからフローのサブフローを呼び出し、結果を受け取れるので、入力画面を自由に作れます。アプリを閉じるとアクションが終わります。呼び出せるのはローカル サブフローだけで、名前は英字で始まるラテン文字だけにします（日本語や空白を入れると、アプリ側に出てきません）。動かす PC には Microsoft Edge WebView2 ランタイムが必要です。2605 で登場し、2608 で一般提供になりました。
  {% include shot.html file="features/power-platform/01-run-power-app.webp" alt="「Run Power App」の設定画面" w="582" h="821" %}

## カスタムアクション（Custom actions）

{% include plan-line.html plan="paid" %}

標準にないアクションを、会社の中で自作して使う仕組みです。2.32 以降と、プレミアムのライセンスが必要です。作り方と配り方は[拡張の記事]({{ '/features/pad-features-extend/' | relative_url }})で紹介しています。
