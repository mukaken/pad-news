---
layout: post
title: "スクリーンショットを取得できませんでした"
date: 2026-12-25 17:04:00 +0900
group: script
categories: [errors]
summary: "無人実行のときだけ失敗するなら、UAC（管理者の確認画面）の設定が原因かもしれません。"
messages:
  - "スクリーンショットを取得できませんでした。"
  - "アクションによるスクリーンショット撮影が、ユーザー アカウント制御 (UAC) プロンプトによって妨げられている可能性があります。この問題を軽減するには、レジストリ ハイブ \"HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System\" にアクセスし、レジストリ キー \"ConsentPromptBehaviorAdmin\" を 5 (Windows 以外のバイナリについて同意を求める) に設定してください"
  - "スクリーンショットをファイルに保存できませんでした。"
  - "Failed to take screenshot. ---> System.ComponentModel.Win32Exception: The handle is invalid"
sources:
  - title: "無人実行でスクリーンショットが失敗する（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/take-screenshot-action-fails-in-unattended-mode"
---

「スクリーンショットを取得」のエラーです。手で動かすと成功し、無人実行でだけ失敗する形がよくあります。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。

- スクリーンショットを取得できませんでした。
- アクションによるスクリーンショット撮影が、ユーザー アカウント制御 (UAC) プロンプトによって妨げられている可能性があります。この問題を軽減するには、レジストリ ハイブ "HKEY\_LOCAL\_MACHINE\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System" にアクセスし、レジストリ キー "ConsentPromptBehaviorAdmin" を 5 (Windows 以外のバイナリについて同意を求める) に設定してください
- スクリーンショットをファイルに保存できませんでした。

公式ページに載っている英語の文です。

- `Failed to take screenshot. ---> System.ComponentModel.Win32Exception: The handle is invalid`

## 考えられる原因と直し方

1. **UAC の確認が、画面を隠している。** 管理者の確認の出し方が、「画面全体を暗くして聞く」設定になっていると起きます。会社の管理者に、「Windows 以外のバイナリについて同意を求める」（値は 5。Windows の最初の設定）に戻せるかを相談します。安全に関わる設定なので、自分の判断だけで変えないようにします。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/take-screenshot-action-fails-in-unattended-mode)・アプリの案内・補足〕
2. **画面がロックされている、切断されている。** 写す画面がない状態です。[非インタラクティブ モードのエラー]({{ '/errors/non-interactive/' | relative_url }})も見てください。〔補足〕
3. **保存先が違う。** フォルダーがあるか、ファイルの名前に `/` や `:` が入っていないかを見ます。日時を名前に入れたときに起きやすい間違いです。〔補足〕
4. **画面の番号が違う。** モニターの数が変わると、選んだ画面がないことがあります。「すべての画面」に変えます。〔補足〕

## 関連するエラー

- [非インタラクティブ モードで…できません]({{ '/errors/non-interactive/' | relative_url }})
- [無人実行で、画面（セッション）を作れない]({{ '/errors/unattended-session/' | relative_url }})
- [アプリの権限が違うとき、画面がロックされているとき（UIPI）]({{ '/errors/app-elevated/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　システム]({{ '/features/pad-actions-system/' | relative_url }})
- [PADの機能一覧　フローの実行方法]({{ '/features/pad-features-run/' | relative_url }})
