---
layout: post
title: "UI 要素を取得できません"
date: 2026-12-25 16:31:00 +0900
group: ui
categories: [errors]
summary: "デスクトップのアプリでいちばん多いエラー。画面に出ているか、セレクターが変わっていないかを順に調べます。"
messages:
  - "… に失敗しました (UI 要素を取得できません)"
  - "テキストボックスに書き込めません (テキストボックスが見つかりません)"
  - "ボタンを押せません (ボタンが見つかりません)"
  - "Failed to get UI element"
  - "Action failed (failed to get UI element)"
sources:
  - title: "UI 要素やウィンドウを取得できない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors"
  - title: "UI 要素を取得できない（Yahoo!知恵袋、2024年9月）"
    url: "https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q14304284029"
  - title: "UI 要素を取得できないエラー（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/failed-get-ui-element"
  - title: "セレクターの連番への対処（WEBS Studio、2021年6月）"
    url: "https://webs-studio.jp/rpa/power-automate-desktop/1705/"
---

ウィンドウは見つかったのに、その中のボタンや入力欄を見つけられなかったときのエラーです。「…」には「クリック」など、しようとした操作が入ります。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- … に失敗しました (UI 要素を取得できません)
- テキストボックスに書き込めません (テキストボックスが見つかりません)
- ボタンを押せません (ボタンが見つかりません)

公式ページに載っている英語の文です。

- `Failed to get UI element`
- `Action failed (failed to get UI element)`

## 考えられる原因と直し方

1. **まだ画面に出ていない、隠れている。** 「ウィンドウ コンテンツを待機」を前に入れ、その部品が出るまで待ちます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors)・アプリの案内〕
   - 一覧の下のほうにあって画面に見えていない項目を、クリックできなかったという相談があります。ファイルを開くだけなら、「アプリケーションの実行」にファイルのパスを渡すほうが確実だと回答されています。〔[投稿](https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q14304284029)〕
2. **セレクターに、変わる文字が入っている。** 日付、番号、ファイル名などです。UI 要素を取り直し、前のセレクターと見比べて、違うところを「次の値で開始」や「含む」の条件に変えるか、チェックを外します。〔[公式1](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors)・[公式2](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/failed-get-ui-element)〕
   - ダウンロードしたファイルの名前に連番が付く画面で、条件を「含む」に変えて直した例があります。〔[投稿](https://webs-studio.jp/rpa/power-automate-desktop/1705/)〕
3. **違う UI 要素を選んでいる。** 似た名前の要素を選んでいないか、アクションの「UI 要素」を見ます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors)〕
4. **アプリが新しくなった。** 版が上がると部品の名前が変わることがあります。セレクターの修復を試し、直らなければ取り直します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors)〕
5. **アプリだけが管理者の権限で動いている。** [アプリの権限が違うとき]({{ '/errors/app-elevated/' | relative_url }})を見てください。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors)〕

## 直らないとき

- 画像や文字を目印にする方法に変えます。「マウスを画像に移動」や「画面上のテキストにマウスを移動する (OCR)」で、移動したあとにクリックを送れます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/failed-get-ui-element)〕

## 関連するエラー

- [ウィンドウを取得できません]({{ '/errors/window-not-found/' | relative_url }})
- [アプリの権限が違うとき、画面がロックされているとき（UIPI）]({{ '/errors/app-elevated/' | relative_url }})
- [エラーは出ないのに、クリックや入力が効かない]({{ '/errors/ui-click-no-effect/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　UI オートメーション]({{ '/features/pad-actions-ui-automation/' | relative_url }})
- [PADの機能一覧　UI 要素・セレクター・画像]({{ '/features/pad-features-ui-elements/' | relative_url }})
