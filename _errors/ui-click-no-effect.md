---
layout: post
title: "エラーは出ないのに、クリックや入力が効かない"
date: 2026-12-25 16:33:00 +0900
group: ui
categories: [errors]
summary: "フローは最後まで動くのに、画面では何も起きない。違う場所に入力される。フォーカス、権限、入力のブロックを疑います。"
sources:
  - title: "ウィンドウにフォーカスできない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/focus-window-action-not-working"
  - title: "入力のブロックのあとに操作が失敗する（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/block-input-action-issues"
  - title: "デスクトップ アプリを操作できない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-interact-with-desktop-application"
  - title: "違う UI 要素がクリック、入力される（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/wrong-ui-element-clicked-populated"
  - title: "ドロップダウンの値を選べない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/set-drop-down-list-value-fails"
  - title: "PAD でつまずいた点（note・momo_rpa さん、2021年5月）"
    url: "https://note.com/momo_rpa/n/n31a6b4156cae"
---

エラーの文が出ないので、いちばん気づきにくい止まり方です。フローは成功しているのに結果が違うときは、次の順に見ます。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## 考えられる原因と直し方

1. **ウィンドウが手前に来ていない。** 「ウィンドウにフォーカスする」だけでは足りないアプリがあります。そのあとに、ウィンドウの中を1回クリックするアクションを足します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/focus-window-action-not-working)〕
2. **「入力のブロック」を使っている。** これをオンにしたあとは、クリックや入力のアクションがエラーなしで飛ばされることがあります。使わない形にするか、操作の前にいったんオフにします。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/block-input-action-issues)〕
3. **アプリだけが管理者の権限で動いている。** このときもエラーは出ません。[アプリの権限が違うとき]({{ '/errors/app-elevated/' | relative_url }})を見てください。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/cannot-interact-with-desktop-application)〕
4. **違う部品に入力される。** フォーカスが動くときに、アプリが独自の処理をしている場合です。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/wrong-ui-element-clicked-populated)〕
   - クリックは、「ウィンドウの UI 要素の上にマウス ポインターを移動する」のあとに「マウス クリックの送信」を置く形に分けます。
   - 入力は、「ウィンドウ内のテキスト フィールドをフォーカス」のあとに「キーの送信」を置く形に分けます。
5. **ドロップダウンが選ばれない。** 名前ではなく番号で選びます。だめなら、矢印のクリックと項目のクリックの2つに分けます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/set-drop-down-list-value-fails)〕
6. **キー入力が速すぎる。** 「キーの送信」の「キー入力の間隔の遅延」を大きくします。100 ミリ秒くらいにしないと、入力が抜ける可能性が高いという投稿があります。〔[投稿](https://note.com/momo_rpa/n/n31a6b4156cae)〕

## 関連するエラー

- [アプリの権限が違うとき、画面がロックされているとき（UIPI）]({{ '/errors/app-elevated/' | relative_url }})
- [UI 要素を取得できません]({{ '/errors/ui-element-not-found/' | relative_url }})
- [クリックや入力のシミュレーションに失敗しました]({{ '/errors/ui-simulate-failed/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　UI オートメーション]({{ '/features/pad-actions-ui-automation/' | relative_url }})
- [PADのアクション一覧　メッセージ ボックス・マウスとキーボード]({{ '/features/pad-actions-dialog-mouse-clipboard/' | relative_url }})
