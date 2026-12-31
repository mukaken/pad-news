---
layout: post
title: "フローを保存できない、作れない、一覧に出ない"
date: 2026-12-25 17:07:00 +0900
group: run
categories: [errors]
summary: "構文エラー、大きさの制限、環境の権限、ネットワーク。保存できないまま閉じないための退避の方法も載せています。"
messages:
  - "フローを保存できません"
  - "フローの保存中にエラーが発生しました。やり直してください。問題が解決しない場合は、管理者に問い合わせてください。"
  - "フローのサイズが制限を超えているため、フローを保存できません。フローを分割して、やり直してください。"
  - "この環境でフローを作成することは許可されていません。管理者に問い合わせるか、既定の環境またはアクセス許可を持つ環境に切り替えてください。"
  - "フローの初期化に失敗しました。アクティブなインターネット接続があることを確認して、管理者に問い合わせてください。"
sources:
  - title: "2.46 以降で環境を読み込めない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/environment-load-fails-insufficient-permissions-after-2-46"
  - title: "フローの作成、編集、保存、表示ができない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-sign-in-create-edit-save-view-desktop-flows"
  - title: "コンソールにフローが出ない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/console-not-show-desktop-flows"
---

保存できないときは、閉じる前に中身を退避します。アクションを全部選んでコピーし、メモ帳に貼り付けておくと、あとで PAD に貼り戻せます。コピーされるのは今開いているサブフローだけなので、サブフローがあれば1つずつ同じようにします。〔補足〕

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。

- フローを保存できません
- フローの保存中にエラーが発生しました。やり直してください。問題が解決しない場合は、管理者に問い合わせてください。
- フローのサイズが制限を超えているため、フローを保存できません。フローを分割して、やり直してください。
- この環境でフローを作成することは許可されていません。管理者に問い合わせるか、既定の環境またはアクセス許可を持つ環境に切り替えてください。
- フローの初期化に失敗しました。アクティブなインターネット接続があることを確認して、管理者に問い合わせてください。

## 考えられる原因と直し方

1. **赤い印が残っている。** 構文エラーがあると保存できません。[構文エラーです]({{ '/errors/syntax-error/' | relative_url }})を見て直します。〔アプリの案内〕
2. **フローが大きすぎる。** 画像や UI 要素の多いフローで起きます。一部を別のフローに分け、「Desktop フローを実行」で呼び出します。使っていない画像と UI 要素を消すのも効きます。〔アプリの案内・補足〕
3. **その環境で作る権限がない。** 画面の右上で、環境を切り替えます。どの環境を使うかは、会社の決まりに従います。〔アプリの案内〕
   - 2.46 以降で、前は使えた環境が急に使えなくなったなら、管理者に「ソリューション」テーブルの読み取りの権限（prvReadSolution）を確かめてもらいます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/environment-load-fails-insufficient-permissions-after-2-46)〕
4. **ネットワークが止めている。** 同じ操作を Power Automate のサイトで試します。サイトでできて PAD でできないなら、必要な接続先が止められているか、プロキシの認証で止まっています。管理者に、公式ページの一覧を渡します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-sign-in-create-edit-save-view-desktop-flows)〕
5. **一覧に何も出ない。** 更新のボタンを押し、環境とアカウントが合っているかを見ます。サイトには出るのに PAD に出ないなら、4と同じくネットワークを疑います。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/console-not-show-desktop-flows)・補足〕

## 関連するエラー

- [構文エラーです]({{ '/errors/syntax-error/' | relative_url }})
- [ポリシーによってブロックされています]({{ '/errors/policy-blocked/' | relative_url }})
- [サインイン中にエラーが発生しました]({{ '/errors/sign-in-error/' | relative_url }})

## 関連する機能の記事

- [PADの機能一覧　フローの実行方法]({{ '/features/pad-features-run/' | relative_url }})
- [PADの機能一覧　管理者向けの設定]({{ '/features/pad-features-admin/' | relative_url }})
