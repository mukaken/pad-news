---
layout: post
title: "1件失敗しても、残りの処理を続ける"
date: 2026-12-25 16:43:00 +0900
group: flow
categories: [recipes]
summary: "ループの中をエラー処理のブロックで囲み、失敗した件だけを記録して次に進みます。"
sources:
  - title: "Excelのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "変数のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "フロー コントロールのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "エラーの処理（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/errors"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

100件のうち3件目で止まり、残りが全部終わっていなかった、というのを防ぎます。失敗した件は飛ばし、あとで人が見られるように残します。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **Excel の起動** と **Excel ワークシートから読み取る** で、見出しありで一覧を読み取ります。ブックは開いたままにします。
2. **変数の設定**：変数 `RowNumber` に `1` を入れます。1 は見出しの行の番号です。
3. **For each**：`%ExcelData%` を1行ずつ処理します。
   1. **変数を大きくする**：`%RowNumber%` に `1` を足します。
      {% include shot.html file="features/variables/17-increase-variable.webp" alt="「変数を大きくする」の設定画面" w="658" h="318" %}
   2. **変数の設定**：変数 `Result` に `済` を入れます。
   3. **ブロック エラー発生時**：
      {% include shot.html file="features/flow-control/08-on-block-error.webp" alt="「ブロック エラー発生時」の設定画面" w="668" h="539" %}
      - 「すべてのエラー (既定)」の「新しいルール」で「変数の設定」を選び、`Result` に `エラー` を入れます。
      - 「フロー実行を続行する」を選び、「ブロックの末尾に移動する」にします。
      - 「フロー終了エラーを処理する」をオンにします。
   4. ブロックの中（End の上）に、1件分の処理を全部置きます。
   5. ブロックの End の下に **Excel ワークシートに書き込む** を置き、「行」`%RowNumber%` の結果の列に `%Result%` を書き込みます。続けて **Excel の保存** を置くと、途中で止まっても記録が残ります。
4. **Excel を閉じる**：「ドキュメントを保存」で閉じます。

うまくいけば `済` のまま、途中で失敗すれば `エラー` に変わって書き込まれます。

## 設定のポイント

- 何のエラーだったかも残したいときは、3-5 の前に **最後のエラーを取得** を置き、「エラーを消去する」をオンにします。`%LastError.Message%` に内容が入ります。消去しておかないと、次の件で前のエラーを拾うことがあります。
- 終わったあとに、`エラー` の件数を数えて知らせると、見落としを防げます。

## つまずきやすいところ

- **ブロックは、ループの中に置きます**。ループの外側を囲むと、1件失敗しただけで残り全部が飛ばされます。
- **「フロー終了エラーを処理する」がオフだと、拾えない誤りがあります**。リストの範囲を超えたときや、0 で割ったときなどです。
- **失敗した画面が開いたままだと、次の件も失敗します**。ブロックの最初に、いつもの画面に戻す操作を入れておきます。
- **中のアクションに「エラー発生時」を付けていると、そちらが先に働きます**。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})

## 関連するレシピ

- [処理の結果を Excel の同じ行に書き戻す]({{ '/recipes/excel-write-status/' | relative_url }})
- [うまくいくまで何回かやり直す]({{ '/recipes/flow-retry/' | relative_url }})
- [エラーのときに画面の画像を付けてメールで知らせる]({{ '/recipes/flow-notify-error/' | relative_url }})

## 関連するエラー

- [止まらないフローにする（エラー処理の基本）]({{ '/errors/error-handling/' | relative_url }})
- [インデックスは範囲外です]({{ '/errors/index-out-of-range/' | relative_url }})
- [式を評価できません、0 で割る演算は許可されません]({{ '/errors/expression-failed/' | relative_url }})
