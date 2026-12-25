---
layout: post
title: "ウィンドウを取得できません"
date: 2026-12-25 16:32:00 +0900
group: ui
categories: [errors]
summary: "題名に日付やファイル名が入るウィンドウで起きやすいエラーです。題名の条件をゆるめる方法を紹介します。"
messages:
  - "… に失敗しました (ウィンドウを取得できません)"
  - "ウィンドウを取得できません (ウィンドウが見つかりません)"
  - "ウィンドウが … 秒以内に開きませんでした"
  - "Failed to get window"
sources:
  - title: "UI 要素やウィンドウを取得できない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors"
  - title: "日付の入ったウィンドウの題名（Qiita・hondam さん、2023年12月）"
    url: "https://qiita.com/hondam/items/4ce75859fbede9bfc4cf"
---

操作する前に、ウィンドウそのものを見つけられなかったときのエラーです。中のボタンより先に、ウィンドウを調べます。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- … に失敗しました (ウィンドウを取得できません)
- ウィンドウを取得できません (ウィンドウが見つかりません)
- ウィンドウが … 秒以内に開きませんでした

公式ページに載っている英語の文です。

- `Failed to get window`

## 考えられる原因と直し方

1. **アプリがまだ開いていない。** 「ウィンドウを待機する」を入れます。起動に時間がかかるアプリなら、待つ時間も延ばします。〔アプリの案内・補足〕
2. **ウィンドウの題名が変わった。** 「売上_20261225.xlsx - Excel」のように、題名に日付や件数が入ると、次の日には見つかりません。UI 要素の画面で、いちばん上にあるウィンドウのセレクターを開き、題名の条件を「と等しい」から「次の値で開始」や「含む」に変えます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors)〕
   - 題名の日付が原因で止まり、ファイルをいつも同じ名前で保存する形にして避けた、という投稿があります。〔[投稿](https://qiita.com/hondam/items/4ce75859fbede9bfc4cf)〕
3. **同じ題名のウィンドウが2つある。** 確認の画面や、前の実行の残りがないかを見ます。〔補足〕
4. **最小化されている、別の画面にある。** 前に「ウィンドウの状態の設定」や「ウィンドウにフォーカスする」を入れます。〔補足〕
5. **アプリだけが管理者の権限で動いている。** [アプリの権限が違うとき]({{ '/errors/app-elevated/' | relative_url }})を見てください。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors)〕

## 関連するエラー

- [UI 要素を取得できません]({{ '/errors/ui-element-not-found/' | relative_url }})
- [アプリの権限が違うとき、画面がロックされているとき（UIPI）]({{ '/errors/app-elevated/' | relative_url }})
- [Excel ドキュメントが見つからない、添付できない]({{ '/errors/excel-attach-not-found/' | relative_url }})

## 関連するレシピ

- [アプリを起動して、画面が出てから操作する]({{ '/recipes/app-launch-wait/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　UI オートメーション]({{ '/features/pad-actions-ui-automation/' | relative_url }})
- [PADの機能一覧　UI 要素・セレクター・画像]({{ '/features/pad-features-ui-elements/' | relative_url }})
