---
layout: post
title: "PADのアクション一覧　作業キュー・ログ・テスト"
date: 2026-12-24 11:59:00 +0900
group: actions
categories: [features]
summary: "処理待ちのデータを順にさばく作業キュー、実行ログへの書き込み、フローのテストに使うアクション11個を紹介します。"
sources:
  - title: "作業キューのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/workqueues"
  - title: "ログのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/logging"
  - title: "テストのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/testing"
  - title: "Power Automate for desktop 2610 リリースノート（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2610"
---

大量の処理を確実に回すためのグループです。

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。押すと大きく表示できます。

「試した設定」と「結果」は、2026年12月25日に、バージョン 2612（11.2612.152.0）で実際に動かした記録です。主な設定だけを書いています。書いてある設定で動いたことを示すもので、ほかの選択肢は、ほとんど試していません。値は試験用で、文字の値には、ファイルから変数に読み込んで渡したものもあります。この記録がないアクションは、確認が済んでいないだけで、動かないという意味ではありません。

## 作業キュー（Work queues）

プレミアムの機能です。先に Power Automate ポータルで作業キューを作っておきます。

- **作業キュー項目を処理する**（Process work queue items）：キューから項目を1つずつ取り出し、なくなるまで中のアクションをくり返します。「行のフィルター」に FetchXML を書くと、取り出す順番や条件を変えられます。そのときは、有効期限などの設定が自動では効かなくなるので、必要な条件は自分で書きます。
  {% include shot.html file="features/work-queues/01-process-work-queue-items.webp" alt="「作業キュー項目を処理する」の設定画面" w="582" h="393" %}
- **作業キュー項目を更新する**（Update work queue item）：処理した項目を、処理済みやエラーの状態に変えます。
  {% include shot.html file="features/work-queues/02-update-work-queue-item.webp" alt="「作業キュー項目を更新する」の設定画面" w="582" h="414" %}
- **作業キュー項目を追加する**（Add work queue item）：項目を1つ足します。優先度と期限も付けられます。
  {% include shot.html file="features/work-queues/03-add-work-queue-item.webp" alt="「作業キュー項目を追加する」の設定画面" w="582" h="776" %}
- **複数の作業キュー項目を追加する**（Add multiple work queue items）：データテーブルから、項目をまとめて足します。データテーブルには、公式のページで決められた8つの列が必要です。同じページに、その表を作るコードがあり、デザイナーに貼り付けて使えます。
  {% include shot.html file="features/work-queues/04-add-multiple-work-queue-items.webp" alt="「複数の作業キュー項目を追加する」の設定画面" w="582" h="393" %}
- **遅延した項目を再キューする**（Requeue item with delay）：処理中の項目を、指定した日時まで保留にしてキューに戻します。
  {% include shot.html file="features/work-queues/05-requeue-item-with-delay.webp" alt="「遅延した項目を再キューする」の設定画面" w="582" h="440" %}
- **作業キュー項目の処理中のメモを更新する**（Update work queue item processing notes）：状態を変えずに、処理のメモだけを書き換えます。
  {% include shot.html file="features/work-queues/06-update-work-queue-item-processing-notes.webp" alt="「作業キュー項目の処理中のメモを更新する」の設定画面" w="582" h="393" %}
- **フィルターで作業キュー項目を取得する**（Get work queue items by filter）：FetchXML の条件に合う項目を一覧で取得します。条件だけでなく、取り出す列と並び順も FetchXML に書く必要があります。取得は既定で5000件までです。
  {% include shot.html file="features/work-queues/07-get-work-queue-items-by-filter.webp" alt="「フィルターで作業キュー項目を取得する」の設定画面" w="582" h="434" %}

## ログ（Logging）

日本語版のアプリでは、グループ名が「ログイン中」と表示されます。サインインとは関係なく、ログを記録するグループです。

- **ログ メッセージ**（Log message）：実行の詳細に、情報、警告、エラーのどれかの印を付けたメッセージを残します。長さは128文字までです。プレミアムの機能で、デザイナーからの実行では送られません。
  <span class="tested"><b>試した設定：</b>ログ レベルは情報（既定）</span>
  <span class="tested"><b>結果：</b>保存していないフローでも、エラーなく終わった。ログが書かれた先は見ていない。</span>
  {% include shot.html file="features/logging/01-log-message.webp" alt="「ログ メッセージ」の設定画面" w="620" h="362" %}

## テスト（Testing）

テストケースの中で使います。プレミアムのライセンスが必要です。

- **デスクトップ フローをテストする**（Test a desktop flow）：フローを実行し、出力変数を受け取ります。
  {% include shot.html file="features/testing/03-test-desktop-flow.webp" alt="「デスクトップ フローをテストする」の設定画面" w="582" h="393" %}
- **デスクトップ フローのサブフローをテストする**（Test a subflow of a desktop flow）：フローの中の1つのサブフローだけを実行します。2605 で加わりました。グローバルサブフローには 2610 から対応しています。アクションの公式ページには「ローカルだけ」と書かれたままですが、リリースノートのほうが新しい情報です。
  {% include shot.html file="features/testing/02-test-subflow-of-desktop-flow.webp" alt="「デスクトップ フローのサブフローをテストする」の設定画面" w="582" h="393" %}
- **アサート**（Assert）：結果が期待どおりかを式で確かめ、違うときはメッセージを出してテストを失敗にします。
  <span class="tested"><b>試した設定：</b>結果が True になる式</span>
  <span class="tested"><b>結果：</b>そのまま次へ進んだ。False のときの動きは試していない。</span>
  {% include shot.html file="features/testing/01-assert.webp" alt="「アサート」の設定画面" w="582" h="393" %}

作業キューの仕組みは[作業キューと監視の記事]({{ '/features/pad-features-work-queue-monitor/' | relative_url }})、テストケースの作り方は[デバッグとテストの記事]({{ '/features/pad-features-debug-test/' | relative_url }})で紹介しています。
