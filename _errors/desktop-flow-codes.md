---
layout: post
title: "クラウドから動かしたときの英語のエラー コード一覧"
date: 2026-12-25 17:12:00 +0900
group: run
categories: [errors]
summary: "実行の履歴に出る WindowsIdentityIncorrect、NoCandidateMachine などの英語のコードから、意味と最初にすることを引けます。"
messages:
  - "WindowsIdentityIncorrect"
  - "NoCandidateMachine"
  - "SessionExistsForTheUserWhenUnattended"
  - "AttendedUserSessionNotActive"
  - "AttendedUserNotLoggedIn"
  - "UIFlowAlreadyRunning"
  - "UnsupportedRpaScriptSchemaVersion"
  - "DesktopFlowsActionTimeout"
  - "ConnectionNotEstablished"
  - "ExpiredDesktopFlowConnection"
  - "SessionHasLoggedOff"
  - "AgentNotReachable"
  - "UIFlowAgentNotAvailable"
  - "RDPIsNotEnabled"
  - "AccountLockedOut"
  - "InvalidUIFlowsCertificates"
  - "NoListenerConnected"
  - "MachineNotFound"
  - "DesktopFlowsActionThrottled"
  - "SessionCreationWinLogonFailure"
  - "SessionCreationInvalidCredentials"
  - "RdpPermissionNotGranted"
sources:
  - title: "実行時のエラー コード（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-errors-running-attended-or-unattended-desktop-flows"
  - title: "期限の切れた接続のエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-expired-desktop-flow-connection"
  - title: "エージェントのエラー コード（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/agent-connectivity-issues-pad"
---

クラウド フローからデスクトップ フローを動かすと、失敗したときに英語のコードが出ます。よく出そうなものを、公式ページの表から選びました。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-errors-running-attended-or-unattended-desktop-flows)〕

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

| コード | 意味 | 最初にすること |
|---|---|---|
| `WindowsIdentityIncorrect` | 接続のユーザー名かパスワードが違う | [資格情報のエラー]({{ '/errors/credentials-invalid/' | relative_url }})を見る |
| `SessionCreationInvalidCredentials` | 無人実行の画面を作れない（資格情報が違う） | 同上。ユーザー名の書き方も見る |
| `AccountLockedOut` | 失敗が続いて、アカウントがロックされた | 管理者に解除を頼み、接続のパスワードを直す |
| `RdpPermissionNotGranted` | リモート接続の権限がない | ユーザーを Remote Desktop Users グループに入れる |
| `RDPIsNotEnabled` | リモート デスクトップがオフ | Windows の設定でオンにする |
| `NoCandidateMachine` | 待ち時間の中で、空いたパソコンがなかった | [空いているコンピューターがないとき]({{ '/errors/queue-no-machine/' | relative_url }})を見る |
| `UIFlowAlreadyRunning` | 別のフローが動いている | 終わるのを待つか、止める |
| `SessionExistsForTheUserWhenUnattended` | 無人実行のユーザーが、サインインしたまま | [無人実行のエラー]({{ '/errors/unattended-session/' | relative_url }})を見る |
| `AttendedUserSessionNotActive` | 人のいる実行なのに、画面がロックか切断されている | ロックを外しておく |
| `AttendedUserNotLoggedIn` | 接続のユーザーが、サインインしていない | そのユーザーでサインインする |
| `SessionCreationWinLogonFailure` | Windows の画面を作れない | パソコンを再起動する |
| `SessionHasLoggedOff` | 実行の途中でサインアウトされた | フローの中や会社の設定に、サインアウトがないか見る |
| `UIFlowAgentNotAvailable` | Power Automate サービスが動いていない | Windows の「サービス」で開始する |
| `AgentNotReachable` | 実行の画面と話せなくなった | PAD を更新し、CPU の空きを見る |
| `NoListenerConnected` | パソコンがクラウドにつながっていない | 電源とネットワークを見る |
| `ConnectionNotEstablished` | 通信が途中で止められている | ファイアウォールを管理者に確かめる |
| `MachineNotFound` | 登録が消えた、環境が移された | 登録と接続を見直す |
| `ExpiredDesktopFlowConnection` | 接続の期限が切れた | 接続を編集し、情報を入れ直す〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-expired-desktop-flow-connection)〕 |
| `UnsupportedRpaScriptSchemaVersion` | フローのほうが新しい | パソコンの PAD を更新する |
| `InvalidUIFlowsCertificates` | PAD の証明書の期限が切れた | PAD を更新する |
| `DesktopFlowsActionTimeout` | 決めた時間の中で終わらなかった | 時間を延ばすか、フローを分ける |
| `DesktopFlowsActionThrottled` | 1つの接続を使いすぎた | 接続を分ける |

`AgentNotReachable` の説明は、別の公式ページにあります。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/agent-connectivity-issues-pad)〕

ここにないコードは、[公式ページの一覧](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/troubleshoot-errors-running-attended-or-unattended-desktop-flows)で探せます。

## 関連するエラー

- [空いているコンピューターがない（NoCandidateMachine）]({{ '/errors/queue-no-machine/' | relative_url }})
- [無人実行で、画面（セッション）を作れない]({{ '/errors/unattended-session/' | relative_url }})
- [資格情報のエラー（WindowsIdentityIncorrect）]({{ '/errors/credentials-invalid/' | relative_url }})

## 関連する機能の記事

- [PADの機能一覧　マシン・資格情報・接続]({{ '/features/pad-features-machines/' | relative_url }})
- [PADの機能一覧　フローの実行方法]({{ '/features/pad-features-run/' | relative_url }})
