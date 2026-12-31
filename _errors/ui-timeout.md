---
layout: post
title: "アクションはタイムアウトの秒数以内に完了しませんでした"
date: 2026-12-25 16:39:00 +0900
group: ui
categories: [errors]
summary: "待つ時間を延ばす前に、何を待っているのかを確かめます。リモートの画面や Java のアプリでは別の設定もあります。"
messages:
  - "アクションは、構成されたタイムアウトの … 秒以内に完了しませんでした。タイムアウト値が小さいと、基本となる問題を特定できない可能性があるため、タイムアウト値を大きくする必要がある場合があります。"
sources:
  - title: "UI 要素やウィンドウを取得できない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors"
  - title: "RDP や Citrix の操作に時間がかかり失敗する（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-rdp-automation/interactions-with-rdp-citrix-takes-long-and-fails"
---

「タイムアウトを有効にする」をオンにしたアクションが、決めた秒数の中で終わらなかったときのエラーです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- アクションは、構成されたタイムアウトの … 秒以内に完了しませんでした。タイムアウト値が小さいと、基本となる問題を特定できない可能性があるため、タイムアウト値を大きくする必要がある場合があります。

## 考えられる原因と直し方

1. **秒数が短い。** 値を大きくします。短すぎると、本当の原因を書いたエラーが出る前に、このエラーで止まります。〔アプリの案内〕
2. **そもそも見つからない。** 長くしても同じ所で止まるなら、時間の問題ではありません。タイムアウトをいったんオフにして動かし、[UI 要素を取得できません]({{ '/errors/ui-element-not-found/' | relative_url }})などの元のエラーを確かめます。〔アプリの案内・補足〕
3. **予備のセレクターが多すぎる。** 1つの UI 要素にセレクターをいくつも入れていると、見つからないときに全部を順番に試します。よく当たるものを先頭に置き、使わないものは消します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors)〕
4. **リモートの画面を操作している。** リモート デスクトップや Citrix の中は、返事が遅くなります。PAD の待ち時間を決める設定ファイルに、リモート用の項目があります。Java のアプリ用と、Web ページ用の項目もあります。リモートの中で動く Java のアプリや Web ページなら、接続先のパソコンの設定を変えます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-rdp-automation/interactions-with-rdp-citrix-takes-long-and-fails)〕

## 関連するエラー

- [UI 要素を取得できません]({{ '/errors/ui-element-not-found/' | relative_url }})
- [仮想デスクトップ、ピクチャ イン ピクチャでの操作エラー]({{ '/errors/virtual-desktop/' | relative_url }})
- [ウィンドウを取得できません]({{ '/errors/window-not-found/' | relative_url }})

## 関連するレシピ

- [アプリを起動して、画面が出てから操作する]({{ '/recipes/app-launch-wait/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　UI オートメーション]({{ '/features/pad-actions-ui-automation/' | relative_url }})
