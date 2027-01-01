---
layout: post
title: "PADの機能一覧　コンソール"
date: 2026-12-24 11:28:00 +0900
group: functions
categories: [features]
summary: "フローの一覧、実行、共有、タグ、テンプレート、バージョン管理など、コンソールでできることをまとめました。"
sources:
  - title: "コンソール（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/console"
  - title: "デスクトップフローの作成（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-flow"
  - title: "フローテンプレート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-desktop-flow-templates"
  - title: "タグ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/tags"
  - title: "デスクトップフローの管理（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/manage"
  - title: "バージョン管理（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/version-control"
  - title: "実行専用のロール（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-only-user-role"
  - title: "フローの共有と書き出し（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/share-export-desktop-flows"
  - title: "Power Automate for desktop 2508 リリースノート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2508"
---

コンソールは、PAD を開いたときに最初に出る画面です。フローを探し、動かし、設定を変えます。

## 画面の中身

画像は、バージョン 2612 の画面です。名前や環境名などは、灰色で隠しています。押すと大きく表示できます。

{% include shot.html file="features/screens/console-home.webp" alt="コンソールのホームの画面" w="1512" h="762" max="1000" %}

左の「ホーム」「フロー」「テンプレート」「テスト」「例」で、画面を切り替えます。

{% include shot.html file="features/screens/console-my-flows.webp" alt="コンソールの「フロー」の画面。自分のフローの一覧と、フィルターと検索の欄" w="1512" h="762" max="1000" %}

- **ホーム**：最初の画面です。始め方の案内が並びます。
- **自分のフロー**：自分が作ったフローの一覧です。「フロー」の中にあります。
- **自分と共有**：ほかの人から共有されたフローの一覧です。これも「フロー」の中にあります。
- **例**：見本のフローです。コピーして自分のフローとして使えます。
- **テスト**：テストケースの一覧です。
- **テンプレート**：フローのひな形の一覧です。自分のものと、共有されたものに分かれます。
- **環境の切り替え**：使う環境を選びます。組織が複数あるときは、組織も切り替えられます。
- **検索と絞り込み**：フローを名前やタグで探します。2508 からは、更新日と状態でも絞り込めます。

## フローを作る

ホームの「新しいフロー」か、左上の「新規」の「フロー」を選び、名前を付けて作ります。このとき Power Fx を有効にするかも選べます。「例」にある見本のコピー、テンプレートからの作成もできます。

{% include shot.html file="features/screens/console-new-menu.webp" alt="「新規」のメニュー。フロー、テンプレートからフローを作成、テンプレート、テスト ケース" w="300" h="155" max="300" %}

「例」の見本は、Excel や Web などの種類に分かれています。

{% include shot.html file="features/screens/console-examples.webp" alt="「例」の画面。Excel 自動化、Web オートメーションなど、見本の種類が8つ並ぶ" w="1512" h="762" max="1000" %}

- **テンプレート**：2610 で加わった機能です。エラー処理やログの形をそろえたフローをひな形にして、何度も使えます。テンプレートから作ったフローは独立したコピーなので、あとからひな形を直しても変わりません。職場または学校アカウントが必要で、使えるのは、公開したテンプレートだけです。

## フローを動かす

フローの行の実行ボタンで動かします。入力変数があるときは、値を入れる画面が出ます。状態の列で、実行中かどうかがわかります。ほかの動かし方は[実行方法の記事]({{ '/features/pad-features-run/' | relative_url }})で紹介しています。

## フローのプロパティ

- **名前と説明**：説明は Copilot に書かせることもできます。
- **キーボードショートカット**：フローを動かすキーを決めます。
- **タグ**：フローを分類する札です。複数のタグで絞り込めます。名前はあとから変えられません。
- **エラーのとき**：失敗したときの動きを決めます。画面の画像をログに残す設定もあります。
- **タイムアウト**：決めた時間を超えたら止めます。既定ではオフです。
- **詳細**：所有者、作成日、ID、実行用の URL を確認できます。
- **依存関係**：フローが使っている接続、環境変数、資格情報、子フロー、作業キューの一覧です。2612 で加わりました。

タグ、タイムアウト、Copilot による説明の作成は、職場または学校アカウントだけで使えます。タグ、タイムアウト、画面の画像をログに残す設定は、新しい保存形式（v2 スキーマ）で保存したフローにだけ使えます。

## 設定

右上の「設定」から開きます。「全般」「更新」「データ収集」のタブに分かれています。

{% include shot.html file="features/screens/console-settings.webp" alt="設定の「全般」のタブ。外観、監視/通知、ショートカットキー、外部から呼び出すときの確認" w="267" h="737" max="267" %}

- **外観**：「ライト」「暗い」「システムの既定値」から選びます。
- **監視/通知**：Windows の通知、専用の監視ウィンドウ、なし、から選びます。
- **ショートカットキー**：フローの一時停止と再開、停止のキーを決めます。
- **外部からの実行の確認**：URL やショートカットで動かすときに、確認の画面を出すかを決めます。
- **データ収集**：診断データを Microsoft に送るかを決めます。変えられるのは管理者だけです。
- **更新**：更新の確認ができます。

## 共有

{% include plan-line.html plan="paid" %}

フローの共有には、組織のプレミアムアカウントが必要です。

- **ユーザー**：フローを手元で動かすことと、クラウドフローから使うことができます。元のフローは編集、削除、共有できませんが、「名前を付けて保存」でコピーを作り、それを自分で直すことはできます。
- **共同所有者**：編集、共有、削除もできます。

2611 からは、コンソールの中で共有の追加、変更、解除ができます。実行だけを許す「Desktop Flows Machine User」という役割もあり、作る人と使う人を分けられます。ただし、「Environment Maker」などほかの役割も持っている人は、フローを作れる場合があります。

## バージョン管理

{% include plan-line.html plan="unclear" text="公式ページに、料金の条件が書かれていません。" %}

下書きと公開版を分けて残せます。コンソールやクラウドから動くのは公開版なので、直した内容を反映するには、デザイナーで「公開」を選びます。前の版を見る、戻す、2つの版を並べて比べる、といったことができます。

- 2.62 以降と、v2 スキーマという形式で保存する環境が必要です。機能は環境ごとに順に届き、管理者は Power Platform 管理センターの環境の設定で確認できます。
- 古い版は12か月で消えます。最後に公開した版は残ります。
- 公式の説明では、環境に機能が届いたあとはオフにできません。一方、2606 のリリースノートには、組織単位で使わない設定が加わったとあります。

## 関連するエラー

- [Power Automate が起動しない、通信エラーになる]({{ '/errors/app-communication-error/' | relative_url }})
- [フローの開始に失敗しました]({{ '/errors/flow-not-start/' | relative_url }})
- [フローを保存できない、作れない、一覧に出ない]({{ '/errors/save-create-error/' | relative_url }})
