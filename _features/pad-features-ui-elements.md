---
layout: post
title: "PADの機能一覧　UI 要素・セレクター・画像"
date: 2026-12-24 11:31:00 +0900
group: functions
categories: [features]
summary: "操作する相手を見分ける「UI 要素」の取り込みと管理、セレクターの直し方、画像を使う方法をまとめました。"
sources:
  - title: "UI 要素による自動化（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/ui-elements"
  - title: "UI 要素の検査（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/inspect-ui-elements"
  - title: "カスタムセレクターの作成（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/build-custom-selectors"
  - title: "セレクターのテスト（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/test-selectors"
  - title: "セレクターの修復（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/repair-selector"
  - title: "予備の画像の設定（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/ui-elements-fallback-mechanism"
  - title: "画像による自動化（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/images"
  - title: "UI 要素コレクション（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/ui-elements-collections"
  - title: "コレクションの作成と公開（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-ui-elements-collections"
  - title: "コレクションの管理（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/manage-ui-elements-collections"
  - title: "コレクションの使用と更新（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/use-update-ui-elements-collections"
---

## UI 要素

ボタンや入力欄などの部品を、位置ではなく特徴で見分けるための情報です。Ctrl を押しながら左クリックすると取り込めます。

- **デスクトップの要素**：UI オートメーションのアクションで使います。
- **Web の要素**：ブラウザー自動化のアクションで使います。拡張機能が必要です。

取り込みの方式は3つあります。普段は UIA、古いアプリでは MSAA、より細かい階層まで見たいときは UIA3 Raw を使います。文字を手がかりに見分ける「テキストに基づく取得」もあります。

UI 要素のペインでは、並べ替え、名前の変更、使っている場所の検索、使っていない要素の一括削除ができます。

## UI 要素の検査

画面にある部品を木の形で一覧にして、属性の値を調べる道具です。見つけにくい部品も、ここからフローに追加できます。デザイナーの「ツール」メニューか、UI 要素のペインから開きます。

## セレクター

UI 要素の中身は「セレクター」という指定です。たとえばメモ帳のウィンドウは、次のように表します。

```
:desktop > window[Name="Notes.txt - Notepad"][Process="Notepad"]
```

- **セレクター ビルダー**：セレクターを画面で編集します。文字として直接書くこともできます。
- **比べ方**：「と等しい」のほか、「を含む」「で始まる」「で終わる」「正規表現」などがあります。日付や番号が変わるタイトルに対応できます。
- **変数**：`[Name="%WindowName%"]` のように、変数も入れられます。
- **複数のセレクター**：1つの要素にいくつも用意できます。上から順に試し、見つかったものを使います。
- **テスト**：成功、失敗、複数見つかった、の3つで結果がわかります。
- **修復**：動かなくなったセレクターを、正しい部品を取り直して直します。変数を含むセレクターは直せません。

## 予備の画像（フォールバック）

セレクターで見つからなかったときに、登録しておいた画像で探す設定です。1つの要素に1枚まで登録できます。データの抽出では使えません。2.44 以前のバージョンで保存すると、登録した画像が消えます。

## 画像による自動化

画面の一部を画像として登録し、その場所を探してクリックします。UI 要素が取れないアプリで使います。

- **基本**のアルゴリズムは、200×200 ピクセルより小さい画像に向いています。
- **詳細**のアルゴリズムは、大きい画像や、色が変わる画像に強いとされています。
- **許容度**を上げると、少し違う画像も見つかりますが、間違いも増えます。

画像はフォルダーで整理でき、少し待ってから撮るタイマーもあります。

## UI 要素コレクション

取り込んだ UI 要素をまとめて、ほかのフローや人と共有する機能です。アプリの画面が変わったとき、コレクションを1回直せば、使っているフロー全部に反映できます。プレミアムのライセンスと、2.43 以降、新しい保存形式（v2 スキーマ）の環境が必要です。

## AI による修復

画面が変わって部品が見つからないときに、AI が助ける機能もあります。[Copilot と AI の記事]({{ '/features/pad-features-copilot/' | relative_url }})で紹介しています。
