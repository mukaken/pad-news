---
layout: post
title: "より新しい Power Automate で生成されたフローです"
date: 2026-12-25 16:11:00 +0900
group: design
categories: [errors]
summary: "ほかの人が新しい版で保存したフローを、古い版で開いたとき。版をそろえるのが近道です。"
messages:
  - "このフローは、現在インストールされているバージョンより新しい Power Automate で生成されました。Power Automate の最新バージョンをダウンロードしてインストールし、やり直してください。"
sources:
  - title: "PAD のインストール（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/install"
  - title: "Store 版とランタイムの版が違うときのエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/machine-runtime-msix-errors"
---

フローを作った PAD のほうが、動かそうとしている PAD より新しいときのエラーです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。

- このフローは、現在インストールされているバージョンより新しい Power Automate で生成されました。Power Automate の最新バージョンをダウンロードしてインストールし、やり直してください。

## 考えられる原因と直し方

1. **自分の PAD が古い。** 最新の版に更新します。Microsoft Store 版は Store から、MSI 版はインストーラーをダウンロードして更新します。〔[公式](https://learn.microsoft.com/en-us/power-automate/desktop-flows/install)・アプリの案内〕
2. **会社の決まりで更新できない。** 版をそろえてもらうよう、管理者に相談します。作る人と動かすパソコンの版を、月に1回そろえる日を決めておくと、起きにくくなります。〔補足〕
3. **1台に2種類の PAD が入っている。** Store 版と MSI 版の版が違うと、開くほうによって動きが変わります。片方だけにします。Store 版と、クラウドから動かすためのマシンランタイム（MSI 版のインストーラーで入れるもの）を一緒に使うのは問題ありません。そのときは、2つの版をそろえます。クラウドから Web の操作を動かしたときの `Negotiation failed` も、この形で起きます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/machine-runtime-msix-errors)〕

## 関連するエラー

- [インストールや更新ができない]({{ '/errors/install-update-error/' | relative_url }})
- [フローを保存できない、作れない、一覧に出ない]({{ '/errors/save-create-error/' | relative_url }})
- [ブラウザーとの通信が失敗しました（拡張機能のエラー）]({{ '/errors/browser-extension/' | relative_url }})

## 関連する機能の記事

- [PADの機能一覧　インストール・更新・ブラウザー拡張機能]({{ '/features/pad-features-install/' | relative_url }})
- [PADの機能一覧　フローの実行方法]({{ '/features/pad-features-run/' | relative_url }})
