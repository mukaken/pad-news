---
layout: post
title: "動かす前に、使う人に選んでもらう"
date: 2026-12-25 16:46:00 +0900
group: flow
categories: [recipes]
summary: "支店や期間を一覧から選んでもらい、「キャンセル」を押したらそこで終わる作りにします。"
sources:
  - title: "メッセージ ボックスのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/display"
  - title: "条件のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "フロー コントロールのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "カスタムフォームを扱う（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/handle-custom-forms"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

月や支店が変わるたびにフローを直すのは大変です。最初に選んでもらえば、同じフローをだれでも使えます。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 一覧から選んでもらう

1. **リストから選択ダイアログを表示**：
   {% include shot.html file="features/message-boxes/04-display-select-from-list-dialog.webp" alt="「リストから選択ダイアログを表示」の設定画面" w="582" h="633" %}
   - 「ダイアログのタイトル」と「ダイアログ メッセージ」に、何を選ぶのかを書きます。
   - 「選択元のリスト」に `%['東京', '大阪', '福岡']%` を入れます。
   - 「選択ダイアログを常に手前に表示する」をオンにします。
2. **If**：「最初のオペランド」に `%ButtonPressed%`、「演算子」に「と等しい (=)」、「2 番目のオペランド」に `Cancel` を入れ、中に **フローを停止する** を置きます。
   {% include shot.html file="features/conditionals/05-if.webp" alt="「If」の設定画面" w="658" h="388" %}
3. 選ばれたものは `%SelectedItem%` に入ります。このあとの処理で使います。

## ほかの聞き方

| 聞きたいこと | アクション | 結果 |
|---|---|---|
| 文字や番号 | 入力ダイアログを表示 | `%UserInput%` |
| 日付や期間 | 日付の選択ダイアログを表示 | `%SelectedDate%` |
| 使うファイル | ファイルの選択ダイアログを表示 | `%SelectedFile%` |
| 続けてよいか | メッセージを表示（「メッセージ ボックス ボタン」を「はい - いいえ」に変える） | `%ButtonPressed%` |

いくつもの項目を1つの画面で聞くときは、「カスタム フォームを表示」を使います。入力された値は `%CustomFormData['項目のID']%` で取り出します。ID は英字で始め、英数字で付けます。このフォームの `%ButtonPressed%` には、`Cancel` ではなく、押したボタンに自分で付けた ID が入ります。

## 設定のポイント

- 選ぶ候補をよく変えるなら、Excel やテキスト ファイルに書いておき、読み取った列を「データ テーブル列をリストに取得」でリストにして渡します。
- 日付の範囲を聞くときは、「ダイアログの種類」を「日付範囲 (2 つの日付)」に変えます。終わりの日は `%SecondSelectedDate%` に入ります。

## つまずきやすいところ

- **`%ButtonPressed%` の値は、画面が日本語でも英語です**。`キャンセル` ではなく `Cancel` と比べます。迷ったら、一度動かして変数の中身を見ます。
- **ダイアログを出すアクションを2つ以上置くときは、変数名に気をつけます**。2つ目は `%ButtonPressed2%` のように番号が付くことがあり、If で1つ目の変数を調べたままだと「キャンセル」を見のがします。「生成された変数」で名前を確かめ、`BranchButton` のように分かる名前に変えます。
- **夜間などに無人で動かすフローでは使えません**。答える人がいないので、そこで止まったままになります。設定をファイルに書く方法に変えます。
- 「入力ダイアログを表示」で受け取った数字は文字です。計算に使う前に、「テキストを数値に変換」を通します。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　ダイアログ・マウス・クリップボード]({{ '/features/pad-actions-dialog-mouse-clipboard/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})

## 関連するレシピ

- [フォルダーや宛先をフローの外のファイルに書いておく]({{ '/recipes/flow-settings-file/' | relative_url }})
- [今月の月初と月末の日付を求める]({{ '/recipes/date-month-range/' | relative_url }})
- [同じ処理を別のフローに分けて、値を渡して呼び出す]({{ '/recipes/flow-child/' | relative_url }})

## 関連するエラー

- [非インタラクティブ モードで…できません]({{ '/errors/non-interactive/' | relative_url }})
- [型が合わない、演算子を適用できない]({{ '/errors/type-mismatch/' | relative_url }})
