---
layout: post
title: "無人実行で、画面（セッション）を作れない"
date: 2026-12-25 17:14:00 +0900
group: run
categories: [errors]
summary: "同じユーザーがサインインしたまま、画面に注意書きが出る、時間の制限がある。無人実行だけが失敗するときに見る場所です。"
messages:
  - "SessionExistsForTheUserWhenUnattended"
  - "UnattendedUserSessionLocked"
  - "UnattendedUserSessionDisconnected"
  - "SessionCreationError"
  - "SessionCreationTimeout"
  - "SessionHasLoggedOff"
  - "MaxRDSessionDurationReached"
sources:
  - title: "待ち行列のエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors"
  - title: "無人実行のセッション作成のエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-session-creation-errrors"
  - title: "SessionCreationTimeout のエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/sessioncreationtimeout-error-code"
  - title: "SessionHasLoggedOff のエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/session-has-logged-off-troubleshooting"
  - title: "セッションの時間の上限のエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/desktop-flow-max-session-duration-error"
  - title: "無人実行の画面の解像度（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/set-screen-resolution-unattended-mode"
---

無人実行（アンアテンド型）は、Power Automate が自分で Windows にサインインし、新しい画面を作って動かします。その画面を作れない、または途中でなくなったときのエラーです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

実行の履歴に出る英語のコードです。

- `SessionExistsForTheUserWhenUnattended`
- `UnattendedUserSessionLocked`
- `UnattendedUserSessionDisconnected`
- `SessionCreationError`
- `SessionCreationTimeout`
- `SessionHasLoggedOff`
- `MaxRDSessionDurationReached`

## 考えられる原因と直し方

1. **同じユーザーが、サインインしたままになっている。** `SessionExistsForTheUserWhenUnattended` などのときです。ロックや切断では足りず、サインアウトが必要です。リモート デスクトップを使ったあとは、× で閉じずにサインアウトします。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-desktop-flow-run-queue-errors)〕
2. **サインインのときに、余分な画面が出る。** 会社の注意書きの画面や、ほかの会社の認証ソフトがあると、先へ進めないことがあります。管理者に、外せるかを確かめます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-session-creation-errrors)〕
   - `SessionCreationError` で、接続のユーザー名を `DOMAIN\user` の形にしているなら、社内のドメインにつながらないのが原因のこともあります。パソコンが Microsoft Entra に参加しているなら、`user@domain.com` の形に変えて試します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-session-creation-errrors)〕
3. **サインインに時間がかかる。** `SessionCreationTimeout` は、3分以内に画面ができなかったときのコードです。PAD を更新し、だめなら待つ時間を延ばします。レジストリの `SessionCreationTimeoutSeconds` を変え、Power Automate サービスを再起動します。管理者と行います。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/sessioncreationtimeout-error-code)・補足〕
4. **途中でサインアウトされる。** フローの中にサインアウトや再起動がないか、Windows の更新がなかったかを見ます。`MaxRDSessionDurationReached` なら、リモート接続の時間の制限を管理者に変えてもらいます。〔[公式1](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/session-has-logged-off-troubleshooting)・[公式2](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/desktop-flow-max-session-duration-error)・補足〕
5. **手で動かすと成功する。** 画面の大きさが違うことがあります。画像や Web の要素が見つからないなら、無人実行の解像度を設定します。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/set-screen-resolution-unattended-mode)〕

## 切り分けのしかた

無人実行のユーザーで、別のパソコンからリモート デスクトップで入り、フローを手で動かします。サインインの途中で出る画面も、このときに見えます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-session-creation-errrors)・補足〕

## 関連するエラー

- [クラウドから動かしたときの英語のエラー コード一覧]({{ '/errors/desktop-flow-codes/' | relative_url }})
- [資格情報のエラー（WindowsIdentityIncorrect）]({{ '/errors/credentials-invalid/' | relative_url }})
- [非インタラクティブ モードで…できません]({{ '/errors/non-interactive/' | relative_url }})

## 関連する機能の記事

- [PADの機能一覧　マシン・資格情報・接続]({{ '/features/pad-features-machines/' | relative_url }})
- [PADの機能一覧　フローの実行方法]({{ '/features/pad-features-run/' | relative_url }})
