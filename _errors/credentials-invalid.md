---
layout: post
title: "資格情報のエラー（WindowsIdentityIncorrect）"
date: 2026-12-25 17:13:00 +0900
group: run
categories: [errors]
summary: "PIN は使えません。ユーザー名の書き方は、パソコンが会社にどう参加しているかで変わります。番号ごとの意味も載せました。"
messages:
  - "The credentials provided with the request are invalid."
  - "There's an issue with your credentials. Check your credentials or use different credentials to connect to the machine."
  - "A user has requested a type of logon (for example, interactive or network) that has not been granted."
  - "WindowsIdentityIncorrect"
  - "-1073741715"
  - "-1073741730"
  - "-1073741477"
  - "-1073445812"
  - "-1073741062"
sources:
  - title: "資格情報が無効のエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/invalid-credentials-errors-running-desktop-flows"
  - title: "実行時のエラー コード（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-errors-running-attended-or-unattended-desktop-flows"
  - title: "ログオンの種類が許可されていない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/logon-type-has-not-been-granted"
---

デスクトップ フローの接続に入れたユーザー名とパスワードで、パソコンに入れなかったときのエラーです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

公式ページに載っている英語の文です。

- `The credentials provided with the request are invalid.`
- `There's an issue with your credentials. Check your credentials or use different credentials to connect to the machine.`
- `A user has requested a type of logon (for example, interactive or network) that has not been granted.`

## 考えられる原因と直し方

1. **PIN を入れている。** Windows Hello の PIN は使えません。アカウントのパスワードを入れます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/invalid-credentials-errors-running-desktop-flows)〕
2. **ユーザー名の書き方が違う。** コマンド プロンプトで `dsregcmd /status` を動かし、パソコンの参加のしかたを見ます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/invalid-credentials-errors-running-desktop-flows)〕
   - Microsoft Entra に参加（社内のドメインと両方に参加している場合も）：`user@domain.com` の形
   - 社内のドメインだけに参加：`DOMAIN\user` の形
   - パソコンだけのローカル アカウント：`user` か `.\user` の形〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-errors-running-attended-or-unattended-desktop-flows)〕
3. **パスワードが変わった、期限が切れた。** 接続を編集して、新しいパスワードを入れます。前は動いていたなら、まずこれを疑います。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/invalid-credentials-errors-running-desktop-flows)〕
4. **そのユーザーが、入ることを許されていない。** `-1073741477` のときです。管理者に、ローカル セキュリティ ポリシーの「ローカル ログオンを許可」と「リモート デスクトップ サービスを使ったログオンを許可」などの一覧に、そのユーザーかグループが入っているかを見てもらいます。拒否する側の一覧に入っていないかも見ます。両方に入っていると、ふつうは拒否が優先されます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/logon-type-has-not-been-granted)〕
5. **パソコンが、ドメインや Microsoft Entra ID に届いていない。** 正しく参加できていない、またはネットワークの問題で認証の相手につながらない、という場合です。ネットワークを確かめ、`dsregcmd /status` で参加の状態を見ます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/invalid-credentials-errors-running-desktop-flows)〕

## 確かめ方

別のパソコンからリモート デスクトップで、接続に入れたのと同じユーザー名とパスワードで入ってみます。公式ページは、これをいちばんよい確かめ方としています。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/invalid-credentials-errors-running-desktop-flows)〕

## 番号の意味

| 番号 | 意味 |
|---|---|
| `-1073741715` | ユーザー名かパスワードが違う |
| `-1073741730` | ドメインに届かない、または書き方が違う |
| `-1073741477` | その方法で入ることが許可されていない |
| `-1073445812` | `user@domain.com` と `DOMAIN\user` を逆にしている |
| `-1073741062` | スマート カードが必要なパソコンで、対応していない |

〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/invalid-credentials-errors-running-desktop-flows)〕

## 関連するエラー

- [クラウドから動かしたときの英語のエラー コード一覧]({{ '/errors/desktop-flow-codes/' | relative_url }})
- [無人実行で、画面（セッション）を作れない]({{ '/errors/unattended-session/' | relative_url }})
- [資格情報の取得に失敗しました]({{ '/errors/credential-get-failed/' | relative_url }})

## 関連する機能の記事

- [PADの機能一覧　マシン・資格情報・接続]({{ '/features/pad-features-machines/' | relative_url }})
