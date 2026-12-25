---
layout: post
title: "セレクターを含む要素が見つかりません"
date: 2026-12-25 16:24:00 +0900
group: web
categories: [errors]
summary: "作ったときは動いたのに、次の日に止まる。Web ページのエラーで特に多い、セレクターのずれの直し方です。"
messages:
  - "セレクター … を含む要素が見つかりません。"
  - "セレクター … を含むボタンが見つかりません。"
  - "セレクター '…' を含むフォーム フィールドが見つかりません。"
  - "セレクター … を含むチェック ボックスが見つかりません。"
  - "セレクター … を含むラジオ ボタンが見つかりません。"
  - "要素が見つかりません。"
sources:
  - title: "Web の要素が見つからない（Yahoo!知恵袋、2025年1月）"
    url: "https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q11309453696"
  - title: "実行時に Web の要素を操作できない（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/web-automation-action-fails-runtime"
  - title: "毎回変わる Id への対処（note・chisato_mom さん、2026年6月）"
    url: "https://note.com/forbabygirl/n/n50bc467655bd"
  - title: "無人実行で Web の操作が失敗する（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/web-automation-unattended-failures"
---

ページの中から、指定したボタンや入力欄を見つけられなかったときのエラーです。セレクターとは、画面の部品を見つけるための目印の文字のことです。

文は、PAD 2612 版のアプリに入っている日本語と、公式ページから写しました。実機で再現して確かめたものではありません。直し方の〔公式〕は Microsoft のページ、〔アプリの案内〕は PAD がエラーの詳細に出す文、〔投稿〕は利用者の投稿、〔補足〕はこのサイトの考えです。
{: .muted}

## エラーの文

アプリに出る日本語の文です。「…」のところには、そのときの名前や値が入ります。

- セレクター … を含む要素が見つかりません。
- セレクター … を含むボタンが見つかりません。
- セレクター '…' を含むフォーム フィールドが見つかりません。
- セレクター … を含むチェック ボックスが見つかりません。
- セレクター … を含むラジオ ボタンが見つかりません。
- 要素が見つかりません。

## 考えられる原因と直し方

1. **ページがまだ出終わっていない。** クリックや入力の前に「Web ページのコンテンツを待機」を入れ、次に触る部品が出るまで待ちます。〔アプリの案内・[投稿](https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q11309453696)〕
2. **目印の文字が毎回変わる。** `id` や `class` に、開くたびに変わる番号が入っているページがあります。エラーになったあとで同じ部品を取り直し、前のセレクターと見比べて、変わっているところを探します。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/web-automation-action-fails-runtime)〕
   - 変わる部分だけを外し、「次の値で開始」「含む」のような条件に変えます。例：`div[class="some_class123"]` を `div[class^="some_class"]` にする。
   - 画面に見えている文字で探します。例：`a:contains("ログイン")`。
   - 上の階層の部品に変わる文字があるなら、その階層を外します。
3. **`id` のチェックを外す。** `id` が読み込みのたびに変わるページで、`id` を使わず `class` だけにして直した、という投稿があります。〔[投稿](https://note.com/forbabygirl/n/n50bc467655bd)〕
4. **ページの作りが変わった。** サイトの改修のあとは、要素を取り直すか、セレクターの修復を使います。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/web-automation-action-fails-runtime)・アプリの案内〕
5. **別のタブや別のページを見ている。** 「Web ブラウザー インスタンス」が、操作したいタブのものかを確かめます。ログインの画面に戻されていることもあります。〔補足〕
6. **無人実行のときだけ見つからない。** 画面の解像度が変わると、メニューが折りたたまれるなど、ページの形が変わることがあります。無人実行の解像度を、作ったときとそろえます。〔[公式](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/browser-automation/web-automation-unattended-failures)〕

## 起きにくくする工夫

- 直したセレクターは、セレクター ビルダーの「テスト」で確かめてから保存します。ページを読み込み直してからもう一度テストすると、変わる目印に気づけます。〔アプリの案内・補足〕

## 関連するエラー

- [Web ページのリンクやボタンを押せない]({{ '/errors/web-click-failed/' | relative_url }})
- [ドロップダウンを選べない、Web のデータを抽出できない]({{ '/errors/web-dropdown-extract/' | relative_url }})
- [UI 要素を取得できません]({{ '/errors/ui-element-not-found/' | relative_url }})

## 関連するレシピ

- [Web ページの表示を待ってから操作する]({{ '/recipes/web-wait-load/' | relative_url }})

## 関連する機能の記事

- [PADのアクション一覧　ブラウザーと HTTP]({{ '/features/pad-actions-browser-http/' | relative_url }})
- [PADの機能一覧　UI 要素・セレクター・画像]({{ '/features/pad-features-ui-elements/' | relative_url }})
