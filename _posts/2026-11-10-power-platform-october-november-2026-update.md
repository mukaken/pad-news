---
layout: post
title: "公式ブログの10月・11月の更新まとめ　PAD はテンプレート、スケジュール トリガー、フローチャートの3つ"
date: 2026-11-10 10:00:00 +0900
categories: [blog]
summary: "Power Platform の10月・11月の更新記事で紹介された、PAD の3つの新機能をまとめました。クラウドフローなしで時刻どおりに動かせるスケジュール トリガーは、条件と注意点も公式ドキュメントから補っています。"
sources:
  - title: "What's new in Power Platform: October/November 2026 feature update（Microsoft Power Platform Blog・英語、2026年11月10日）"
    url: "https://www.microsoft.com/en-us/power-platform/blog/power-apps/whats-new-in-power-platform-october-2026-feature-update/"
  - title: "Schedule desktop flows with Scheduled triggers (preview)（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/schedule-desktop-flows"
  - title: "Create and manage desktop flow templates（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-desktop-flow-templates"
  - title: "Use flowchart mode in Power Automate for desktop (preview)（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/flowchart-flow-designer"
  - title: "581784 Export Monitor metrics via API or PAC CLI（ロードマップ・英語）"
    url: "https://www.microsoft.com/en-us/microsoft-365/roadmap?id=581784"
---

*日付は元の記事の公開日です。この記事は2026年12月25日にまとめました。*

2026年の月ごとの更新記事の中で、PAD の話題がいちばん多かった回です。Power Automate の欄にある3つは、すべてデスクトップフローの機能でした。

| 機能 | 段階 | ひとことで言うと |
|---|---|---|
| フローのテンプレート | プレビューの表記なし | 決まった型からフローを作れる |
| スケジュール トリガー | パブリック プレビュー | クラウドフローなしで、時刻どおりに動かせる |
| フローチャート モード | パブリック プレビュー | フローを図で組み立てられる |

## スケジュール トリガー

これまでデスクトップフローを決まった時刻に動かすには、クラウドフローを1つ作って呼び出す必要がありました。スケジュール トリガーを使うと、ポータルのオートメーション センターから直接、時刻と繰り返しを決められます。分、時間、日、週、月の単位で繰り返せて、これから動く予定も一覧で見られます。英語の画面では、「Automation center」の「Manage」にある「Scheduled triggers (Preview)」から作ります。作るときに「Enable」をオンにしないと、無効のまま保存されて動きません。

使うには、次のものが必要です。

- 職場または学校のアカウント
- 自分が所有者か共同所有者で、**公開済み**のデスクトップフロー
- 同じ環境に登録したマシンかマシン グループと、その接続参照
- 有人または無人の実行に必要なライセンス

先に知っておきたい注意点は4つです。

- **逃した回は動きません**：サービスが止まっていたときや、オフにしていた間の分は、あとから実行されません。
- **曜日を選ぶときは7日前までに**：週ごとの予定は、最初に動かしたい日の7日以上前に作らないと、初回が飛ぶことがあります。
- **タイムゾーンは自分で選ぶ**：日本時間で動かすなら、日本のタイムゾーンを選びます。
- **環境の復元の前にはオフに**：復元しても予定は自動で合わせ直されないので、先にすべてオフにするよう案内されています。

順次展開のため、環境によってはまだ出ないことがあります。ロードマップでは10月に提供済みとされていますが、公式ドキュメントは**12月25日の時点でもプレビュー**です。止まると困る処理は、クラウドフローからの実行を残しておくほうが安心です。

## フローのテンプレート

エラー処理、ログ、報告のような決まった型をテンプレートにして、そこから新しいフローを作れます。何もない状態から作る方法と、今あるフローをテンプレートとして保存する方法があります。

- **公開が必要**：公開したテンプレートだけが、選ぶ画面に出ます。
- **できたフローは独立したコピー**：あとでテンプレートを直しても、作り終わったフローは変わりません。
- **そのままは動かせない**：コンソールやクラウドフローから、テンプレートを直接実行することはできません。
- **共有できる**：Power Automate ポータルから、共同所有者か、読み取り専用のユーザーとして共有します。

PAD では [2610]({{ '/2026/10/15/pad-2610-release/' | relative_url }}) で加わりました。

## フローチャート モード

アクションを図の箱、流れを線で表す編集画面です。新しいフローを作るときに選ぶか、今あるフローを「表示」メニューから切り替えます。デバッグ中は、通った道筋と、成功・失敗が図の上に出ます。

- 切り替える前に、フローのエラーをなくしておく必要があります。
- 従来の表示とフローチャートは同じフローの別の見せ方で、片方で直すともう片方にも反映されます。
- 箱をドラッグしても、変わるのは見た目の位置だけです。実行する順番は「並べ替え」で変えます。

PAD には [2607]({{ '/2026/07/16/pad-2607-release/' | relative_url }}) からプレビューとして入っています。操作の説明は[フローデザイナーの記事]({{ '/features/pad-features-designer/' | relative_url }})にもあります。

## 管理者向けの関連する更新

同じ記事では、Power Platform の監視（Monitor）の新機能も2つ、プレビューとして紹介されました。どちらも、12月の時点で使えるのはテナント管理者だけです。

- **アラートの送り先を選べる**：アラートが出たときに動くトリガーが加わり、Teams への投稿や Azure DevOps の作業項目の作成につなげられます。
- **監視の数値を書き出せる**：Monitor に残る30日より長く、自分の保管場所に残せます。ロードマップによると、デスクトップフローも対象です。

アラートの基本は、[4月の監視アラートの記事]({{ '/2026/04/08/monitor-alerts-desktop-flows-work-queues/' | relative_url }})にまとめています。
