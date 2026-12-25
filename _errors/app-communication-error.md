---
layout: post
title: "Power Automate が起動しない、通信エラーになる"
date: 2026-12-25 17:06:00 +0900
group: run
categories: [errors]
summary: "「コンソールが正常に起動しませんでした」と「名前付きパイプ」のエラー。2種類の PAD が入っていないかをまず見ます。"
messages:
  - "Power Automate のコンソールが正常に起動しませんでした。Power Automate を再起動してください。"
  - "Power Automate コンポーネント間の接続を確立できませんでした。名前付きパイプが必要ですが、別のアプリケーションで使用されています。管理者にお問い合わせください。"
  - "初期化中にエラーが発生しました。Power Automate を閉じ、… のパスに移動し、キャッシュ フォルダーを削除してから、もう一度お試しください。"
sources:
  - title: "PAD の部品どうしの接続エラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/failed-connection-between-power-automate-components"
  - title: "起動時の通信エラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/communication-error-console"
---

PAD を開いた直後に出るエラーです。PAD はいくつかの部品に分かれて動いていて、部品どうしが話せないと起動できません。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- Power Automate のコンソールが正常に起動しませんでした。Power Automate を再起動してください。
- Power Automate コンポーネント間の接続を確立できませんでした。名前付きパイプが必要ですが、別のアプリケーションで使用されています。管理者にお問い合わせください。
- 初期化中にエラーが発生しました。Power Automate を閉じ、… のパスに移動し、キャッシュ フォルダーを削除してから、もう一度お試しください。

## 考えられる原因と直し方

1. **Microsoft Store 版と MSI 版の両方が入っている。** Windows の［設定］→［アプリ］→［インストールされているアプリ］で「Power Automate」を探します。2つあれば、どちらかをアンインストールします。版の違う2つを一緒に入れた状態は、サポートの対象外です。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/failed-connection-between-power-automate-components)〕
2. **前の PAD が残っている。** 通知領域のアイコンから終了し、タスク マネージャーで `PAD.` で始まるプロセスが残っていないかを見て、開き直します。〔補足〕
3. **ほかのソフトが、通信の口をふさいでいる。** 「名前付きパイプ」と出るときの、もう1つの原因です。公式ページに、Microsoft の無料ツールで相手のソフトを探す方法があります。見つけたら、そのソフトを止めます。〔[公式1](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/communication-error-console)・[公式2](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/failed-connection-between-power-automate-components)〕
4. **それでも使いたい。** PAD を管理者として実行すると動くことがあります。ただし、起動のたびに確認の画面が出て、無人実行では使えません。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/communication-error-console)〕
5. **「キャッシュ フォルダーを削除して」と出る。** PAD を閉じ、文に出ている場所のフォルダーを消します。サインインし直しになることがあります。〔アプリの案内・補足〕

## 関連するエラー

- [サインイン中にエラーが発生しました]({{ '/errors/sign-in-error/' | relative_url }})
- [インストールや更新ができない]({{ '/errors/install-update-error/' | relative_url }})
- [ブラウザーとの通信が失敗しました（拡張機能のエラー）]({{ '/errors/browser-extension/' | relative_url }})

## 関連する機能の記事

- [PADの機能一覧　インストール・更新・ブラウザー拡張機能]({{ '/features/pad-features-install/' | relative_url }})
