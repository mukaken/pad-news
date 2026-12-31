---
layout: post
title: "空いているコンピューターがない（NoCandidateMachine）"
date: 2026-12-25 17:15:00 +0900
group: run
categories: [errors]
summary: "待ち行列に入ったまま12時間たったときのエラーです。パソコンの電源、サインインの状態、混み具合を調べます。"
messages:
  - "NoCandidateMachine"
  - "No machine able to run the desktop flow has been found."
  - "UIFlowAlreadyRunning"
sources:
  - title: "待ち行列のエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors"
---

動かせるパソコンがないと、フローは順番待ちになります。頼んでから 12 時間たっても始まらないと、このエラーで終わります。フローの中身はまだ動いていません。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors)〕

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

公式ページに載っている英語の文です。

- `NoCandidateMachine`
- `No machine able to run the desktop flow has been found.`
- `UIFlowAlreadyRunning`

## まず見る場所

Power Automate のサイトで、その実行の詳細を開きます。待ち行列の記録に、いつ、なぜ始められなかったかが出ます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors)〕

## 考えられる原因と直し方

1. **パソコンの電源が切れている、つながっていない。** コンピューターの一覧で、状態を見ます。スリープの設定も切っておきます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors)・補足〕
2. **人のいる実行なのに、誰もサインインしていない。** 接続と同じユーザーでサインインし、ロックを外しておきます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors)〕
   - サインインしていても失敗するなら、管理者に、Windows の Remote Desktop Users グループに `NT SERVICE\UIFlowService` が入っているかを見てもらいます。入っていなければ追加し、パソコンを再起動します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors)〕
3. **無人実行なのに、同じユーザーがサインインしている。** サインアウトします。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors)〕
4. **前のフローが終わらない。** メッセージ ボックスで止まっている、終わらないループになっている、などです。止まっている実行を取り消します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors)・補足〕
5. **頼みすぎている。** 同じ時刻に集まっているなら、時間をずらすか、パソコンを増やします。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors)〕
6. **グループにパソコンが入っていない。** コンピューター グループの中身を見ます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors)〕
7. **会社のネットワークで止められている。** プロキシやファイアウォールのせいで、パソコンに届かないことがあります。管理者に確かめてもらいます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors)〕

## 関連するエラー

- [クラウドから動かしたときの英語のエラー コード一覧]({{ '/errors/desktop-flow-codes/' | relative_url }})
- [無人実行で、画面（セッション）を作れない]({{ '/errors/unattended-session/' | relative_url }})
- [コンピューターの登録中にエラーが発生しました]({{ '/errors/machine-registration-failed/' | relative_url }})

## 関連する機能の記事

- [PADの機能一覧　マシン・資格情報・接続]({{ '/features/pad-features-machines/' | relative_url }})
- [PADの機能一覧　フローの実行方法]({{ '/features/pad-features-run/' | relative_url }})
