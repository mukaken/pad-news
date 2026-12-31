---
layout: post
title: "Java のアプリの部品を取れない"
date: 2026-12-25 16:40:00 +0900
group: ui
categories: [errors]
summary: "Java で作られた業務アプリで、画面全体が1つの枠としてしか取れないとき。診断の機能から設定できます。"
sources:
  - title: "Java アプリの UI 要素を取れない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/cannot-access-java-application-elements"
  - title: "UI 要素の選択やレコーダーで部品が見えない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/element-picker-cant-see-elements"
---

Java のアプリは、そのままでは中のボタンや入力欄が PAD から見えません。画面全体が1つの大きな枠になるのが目印です。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## 直し方

1. **トラブルシューティング機能を使う。** 「ヘルプ」の「トラブルシューティング」で、UI と Web の自動化の診断を動かします。Java の項目に問題が出たら、Java のアプリを全部閉じてから、直すボタンを押します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/cannot-access-java-application-elements)〕
2. **アプリの中に Java が入っているか調べる。** 診断が Java を見つけられないときは、タスク マネージャーで `java.exe` を右クリックし、ファイルの場所を開きます。アプリ専用の Java を使っていることがあります。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/cannot-access-java-application-elements)〕
3. **手で設定する。** Java 7 と 8 はファイルを置く方法、Java 9 以降は環境変数 `JDK_JAVA_OPTIONS` を使う方法です。2.70 以降は、一部の専用 Java にも対応しています。Java 7 と 8 で手で置いたファイルは、PAD を更新しても新しくならないので、PAD の更新のたびに置き直します。管理者の権限が要るので、公式ページの手順に沿って行い、最後にパソコンを再起動します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/cannot-access-java-application-elements)〕

## 直らないとき

- 画像か OCR を目印にする方法か、キーボードだけで操作する方法に変えます。画面の拡大率と解像度は、作ったときと同じにします。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/element-picker-cant-see-elements)・補足〕

## 関連するエラー

- [UI 要素を取得できません]({{ '/errors/ui-element-not-found/' | relative_url }})
- [アプリの権限が違うとき、画面がロックされているとき（UIPI）]({{ '/errors/app-elevated/' | relative_url }})
- [画像が見つかりません、画面でテキストが見つかりません]({{ '/errors/image-text-not-found/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　UI オートメーション]({{ '/features/pad-actions-ui-automation/' | relative_url }})
- [PADの機能一覧　UI 要素・セレクター・画像]({{ '/features/pad-features-ui-elements/' | relative_url }})
