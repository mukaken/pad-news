---
layout: post
title: "仮想デスクトップ、ピクチャ イン ピクチャでの操作エラー"
date: 2026-12-25 16:38:00 +0900
group: ui
categories: [errors]
summary: "別の画面の中でフローを動かしているときのエラーと、リモート デスクトップの UI 要素が見つからないときの直し方です。"
messages:
  - "仮想デスクトップがアクティブでない状態では、仮想デスクトップ モードで物理的なマウス クリックを送信できません。"
  - "仮想デスクトップがアクティブでない状態では、仮想デスクトップ モードでマウスを画像に移動できません。"
  - "セレクター '…' を持つ RDP クライアント ウィンドウが見つかりません。"
  - "The remote desktop wasn't found."
sources:
  - title: "リモート デスクトップが見つからない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-rdp-automation/error-remote-desktop-not-found"
  - title: "仮想デスクトップで要素が選べない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-rdp-automation/rdp-no-highlight"
---

手元の画面とは別の場所を操作しているときのエラーです。2つに分けて説明します。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- 仮想デスクトップがアクティブでない状態では、仮想デスクトップ モードで物理的なマウス クリックを送信できません。
- 仮想デスクトップがアクティブでない状態では、仮想デスクトップ モードでマウスを画像に移動できません。
- セレクター '…' を持つ RDP クライアント ウィンドウが見つかりません。

公式ページに載っている英語の文です。

- `The remote desktop wasn't found.`

## 「仮想デスクトップがアクティブでない状態では」と出るとき

ピクチャ イン ピクチャを仮想デスクトップで動かしていて、そちらの画面を見ていないときのエラーです。

1. **マウスを使うアクションが、裏の画面で動いている。** 「アクションをシミュレートする」をオンにして、マウスを使わない形に変えます。Web のアクションなら「物理クリックを送信」をオフにします。〔アプリの案内〕
2. **画像や OCR のアクションが入っている。** 裏の画面では使えません。UI 要素を使う方法に置き換えるか、フローを手前の画面で動かします。〔アプリの案内・補足〕

## リモート デスクトップが見つからないとき

1. **接続のウィンドウの名前が変わった。** 接続先の名前や、接続ファイルの名前が変わると見つからなくなります。UI 要素の一覧でデスクトップの要素を開き、セレクターを修復します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-rdp-automation/error-remote-desktop-not-found)〕
   - Citrix の仮想アプリでは、セレクターに順番の番号（`eq`）が入っていて見つからないこともあります。そのチェックを外して保存します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-rdp-automation/error-remote-desktop-not-found)〕
2. **接続していない、閉じている。** フローの最初で接続し、画面が出るまで待ちます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-rdp-automation/error-remote-desktop-not-found)・補足〕
3. **エージェントが動いていない。** 接続先のパソコンには、仮想デスクトップ用のエージェントが必要です。「トラブルシューティング」の診断で確かめられます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-rdp-automation/rdp-no-highlight)〕

## 関連するエラー

- [クリックや入力のシミュレーションに失敗しました]({{ '/errors/ui-simulate-failed/' | relative_url }})
- [ブラウザーが開始後に終了する、起動できない]({{ '/errors/browser-process-exited/' | relative_url }})
- [アクションはタイムアウトの秒数以内に完了しませんでした]({{ '/errors/ui-timeout/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　UI オートメーション]({{ '/features/pad-actions-ui-automation/' | relative_url }})
- [PADの機能一覧　フローの実行方法]({{ '/features/pad-features-run/' | relative_url }})
