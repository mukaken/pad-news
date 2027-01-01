---
layout: post
title: "いつ何をしたかをテキスト ファイルに残す"
date: 2026-12-25 16:48:00 +0900
group: flow
categories: [recipes]
summary: "日時とメッセージを1行ずつファイルに書き足します。サブフローにしておくと、どこからでも1行で記録できます。"
sources:
  - title: "日時のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/datetime"
  - title: "テキストのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "ファイルのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "変数のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "フロー コントロールのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

止まった場所や、終わるまでにかかった時間を、あとから調べられるようにします。日付ごとに1つのファイルにすると、見やすく、片付けやすくなります。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 記録するサブフローを作る

新しいサブフロー `WriteLog` を作り、次の順に置きます。

1. **現在の日時を取得**：変数名を `LogNow` に変えます。
2. **日時の値をテキスト値に変換**：「変換する datetime」に `%LogNow%` を入れます。「使用する形式」を「カスタム」、「カスタム形式」を `yyyy-MM-dd HH:mm:ss` にし、変数名を `LogTime` に変えます。
   {% include shot.html file="features/text/11-convert-datetime-to-text.webp" alt="「日時の値をテキスト値に変換」の設定画面" w="620" h="401" %}
3. **日時の値をテキスト値に変換**：2と同じように、「カスタム形式」を `yyyyMMdd` にし、変数名を `LogDate` に変えます。
4. **テキストをファイルに書き込む**：
   {% include shot.html file="features/file/08-write-text-to-file.webp" alt="「テキストをファイルに書き込む」の設定画面" w="618" h="535" %}
   - 「ファイル パス」に `C:\ログ\売上取込_%LogDate%.txt` を入れます。
   - 「書き込むテキスト」に `%LogTime% %LogMessage%` を入れます。
   - 「ファイルが存在する場合」を「内容を追加する」に変えます。
   - 「エンコード」を「UTF-8」に変えます。

## 使う側

記録したいところに、次の2つを置きます。

1. **変数の設定**：変数 `LogMessage` に `読み取り開始` や `%ExcelData.RowsCount%件を読み取り` などを入れます。
2. **サブフローの実行**：`WriteLog` を選びます。
   {% include shot.html file="features/flow-control/05-run-subflow.webp" alt="「サブフローの実行」の設定画面" w="658" h="422" %}

## 残しておくと役に立つもの

- 始まりと終わり
- 読み取った件数と、処理できた件数
- 処理中のファイル名や番号
- エラーの内容（`%LastError.Message%`）

## つまずきやすいところ

- **「ファイルが存在する場合」の最初の値は「既存の内容を上書きする」です**。変えないと、最後の1行しか残りません。
- **「エンコード」の最初の値は Unicode です**。途中で変えると、1つのファイルに2種類が混ざって文字化けします。最初に UTF-8 と決めておきます。
- **フォルダーは自動では作られないことがあります**。`C:\ログ` を先に作っておきます。
- **個人情報やパスワードは書きません**。名前の代わりに、番号や行番号を残します。
- 「ログ メッセージ」というアクションもありますが、Power Automate Premium が必要で、1回128文字までです。クラウドから動かすフローの記録に向いています。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　テキストと日時]({{ '/features/pad-actions-text-datetime/' | relative_url }})
- [PADのアクション一覧　ファイルとフォルダー]({{ '/features/pad-actions-file-folder/' | relative_url }})
- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})

## 関連するレシピ

- [エラーのときに画面の画像を付けてメールで知らせる]({{ '/recipes/flow-notify-error/' | relative_url }})
- [Excel の最後の行の下に1行追記する]({{ '/recipes/excel-append-row/' | relative_url }})
- [30日より古いファイルを片付ける]({{ '/recipes/file-delete-old/' | relative_url }})

## 関連するエラー

- [エラーの文の読み方と、詳しい内容の取り出し方]({{ '/errors/how-to-read/' | relative_url }})
- [ファイルの移動、コピー、削除ができない]({{ '/errors/file-operation-failed/' | relative_url }})
