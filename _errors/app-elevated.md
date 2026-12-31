---
layout: post
title: "アプリの権限が違うとき、画面がロックされているとき（UIPI）"
date: 2026-12-25 16:34:00 +0900
group: ui
categories: [errors]
summary: "管理者として動くアプリは、ふつうの権限の PAD からは操作できません。画面のロックや、最小化したリモート接続も同じ文のエラーになります。"
messages:
  - "現在、UI 要素をキャプチャする対象のアプリケーションは昇格した権限で実行していますが、Power Automate はその限りではありません。管理者としてデスクトップ用 Power Automate を実行し、やり直してください。"
  - "Some simulated input commands were not sent successfully. The most common reason for this happening are the security features of Windows including User Interface Privacy Isolation (UIPI)."
sources:
  - title: "UIPI による操作の失敗（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/uipi-issues"
  - title: "UI 要素やウィンドウを取得できない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors"
  - title: "PAD を管理者の権限で動かす（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/run-power-automate-elevated-rights"
---

Windows には、権限の低いアプリから高いアプリを操作させない仕組み（UIPI）があります。相手のアプリが「管理者として実行」されていて、PAD がそうでないと、クリックや入力が届きません。エラーが出ないこともあります。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。

- 現在、UI 要素をキャプチャする対象のアプリケーションは昇格した権限で実行していますが、Power Automate はその限りではありません。管理者としてデスクトップ用 Power Automate を実行し、やり直してください。

公式ページに載っている英語の文です。

- `Some simulated input commands were not sent successfully. The most common reason for this happening are the security features of Windows including User Interface Privacy Isolation (UIPI).`

## 考えられる原因と直し方

1. **相手のアプリが管理者として動いている。** どちらかに権限をそろえます。〔[公式1](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/uipi-issues)・[公式2](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors)〕
   - アプリのショートカットのプロパティにある「互換性」で、「管理者としてこのプログラムを実行する」のチェックを外します。
   - アプリの側を変えられなければ、PAD を管理者として動かします。ただし、効くのはコンソールやデザイナーから動かしたときだけです。クラウドから動かすフローでは効きません。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/run-power-automate-elevated-rights)〕
2. **画面がロックされている、スクリーン セーバーが動いている。** 実行中はロックを外しておきます。スクリーン セーバーは「なし」にします。会社の決まりでロックを切れないときは、無人実行を考えます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/uipi-issues)・補足〕
3. **確認の画面（UAC）が出ている。** 「このアプリがデバイスに変更を加えることを許可しますか」の画面は、PAD から押せません。実行中に出ないようにします。Windows Server では、サインインしたときにサーバー マネージャーが自動で開き、この画面が出ることがあります。サーバー マネージャーの設定で、自動で開かないようにします。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/uipi-issues)〕
4. **リモート デスクトップの画面を最小化した。** 接続元のパソコンで最小化すると、中の画面が描かれなくなります。レジストリの値で変えられますが、設定を間違えると危ないので、公式ページの手順どおりに、管理者と行います。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/uipi-issues)〕

## 直らないとき

- マウスを動かさない方法に変えます。UI のアクションなら「アクションをシミュレートする」をオンにします。Web のアクションなら「物理クリックを送信」と「物理的にキー入力を行ってテキストを入力する」をオフにします。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/uipi-issues)〕

## 関連するエラー

- [エラーは出ないのに、クリックや入力が効かない]({{ '/errors/ui-click-no-effect/' | relative_url }})
- [UI 要素を取得できません]({{ '/errors/ui-element-not-found/' | relative_url }})
- [非インタラクティブ モードで…できません]({{ '/errors/non-interactive/' | relative_url }})

## 関連するレシピ

- [ボタンを選べないアプリをキーボードで操作する]({{ '/recipes/app-keyboard/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　UI オートメーション]({{ '/features/pad-actions-ui-automation/' | relative_url }})
- [PADの機能一覧　インストール・更新・ブラウザー拡張機能]({{ '/features/pad-features-install/' | relative_url }})
