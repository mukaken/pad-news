---
layout: post
title: "ファイル名を見てフォルダーに振り分ける"
date: 2026-12-25 16:15:00 +0900
group: file
categories: [recipes]
summary: "「取引先_日付.pdf」のような名前を区切りで分け、取引先ごとのフォルダーへ移します。フォルダーがなければ作ります。"
sources:
  - title: "フォルダーのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/folder"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "テキストのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/text"
  - title: "ファイルのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "条件のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "データ型のプロパティ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

名前の付け方が決まっているファイルなら、中身を読まなくても振り分けられます。`青木商店_20261225.pdf` を `青木商店` のフォルダーへ移す例です。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **フォルダー内のファイルを取得**：「フォルダー」に振り分け前の場所、「ファイル フィルター」に `*.pdf` を入れます。
2. **For each**：`%Files%` を1つずつ処理します。
   1. **テキストの分割**：「分割するテキスト」に `%CurrentItem.NameWithoutExtension%` を入れます。「区切り記号の種類」を「カスタム」、「カスタム区切り記号」を `_` にします。`%TextList[0]%` が取引先の名前です。
      {% include shot.html file="features/text/14-split-text.webp" alt="「テキストの分割」の設定画面" w="582" h="429" %}
   2. **フォルダーが存在する場合**：「フォルダーが次の場合」を「存在しない」に変え、「フォルダー パス」に `C:\取引先\%TextList[0]%` を入れます。
      {% include shot.html file="features/folder/01-if-folder-exists.webp" alt="「フォルダーが存在する場合」の設定画面" w="620" h="299" %}
   3. 2-2 の中に **フォルダーの作成** を置きます。「新しいフォルダーを次の場所に作成」に `C:\取引先`、「新しいフォルダー名」に `%TextList[0]%` を入れます。もとになる `C:\取引先` は、先に作っておきます。
      {% include shot.html file="features/folder/04-create-folder.webp" alt="「フォルダーの作成」の設定画面" w="582" h="393" %}
   4. 2-2 の End の下に **ファイルの移動** を置きます。「移動するファイル」に `%CurrentItem%`、「宛先フォルダー」に `C:\取引先\%TextList[0]%` を入れます。
      {% include shot.html file="features/file/04-move-file.webp" alt="「ファイルの移動」の設定画面" w="582" h="393" %}

## 年月のフォルダーに分けるとき

2-1 の代わりに **日時の値をテキスト値に変換** を使います。「変換する datetime」に `%CurrentItem.LastModified%` を入れ、「使用する形式」を「カスタム」、「カスタム形式」を `yyyy-MM` にします。2-2 から 2-4 の `%TextList[0]%` は、すべて `%FormattedDateTime%` に変えます。これで、更新した月ごとに分けられます。

## 設定のポイント

- 拡張子で分けるだけなら、分割は要りません。**Switch** の「チェックする値」に `%CurrentItem.Extension%` を入れ、**Case** の「比較する値」に `.pdf` や `.xlsx` を入れます。
- 名前の決まりに合わないファイルが混ざるなら、2-1 のあとに If を置きます。`%TextList.Count%` が「と等しくない (<>)」`2` のとき、先に作っておいた「要確認」フォルダーに移し、続けて **次のループ** を置きます。「次のループ」がないと、移したあとのファイルをもう一度移そうとしてエラーになります。

## つまずきやすいところ

- **移す先に同じ名前のファイルがあると、既定では何も起きません**。振り分け前のフォルダーに残ったファイルがないかを、最後に確かめます。
- **全角の `＿` と半角の `_` は別の文字です**。両方が混ざるなら、先に「テキストを置換する」でそろえます。
- **`_` がないファイル名では、`%TextList[0]%` がファイル名の全体になります**。エラーにならず、その名前のフォルダーができてしまうので、上のように数を先に調べます。
- **拡張子は、大文字の `.PDF` と小文字の `.pdf` が混ざることがあります**。Case で分けるときは、`%CurrentItem.Extension.ToLower%` で小文字にそろえておくと安心です。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　ファイルとフォルダー]({{ '/features/pad-actions-file-folder/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})
- [PADのアクション一覧　テキストと日時]({{ '/features/pad-actions-text-datetime/' | relative_url }})

## 関連するレシピ

- [フォルダーの中のファイルを順に処理する]({{ '/recipes/file-loop-folder/' | relative_url }})
- [文章の中から電話番号や請求番号を抜き出す]({{ '/recipes/text-regex-extract/' | relative_url }})
- [ファイル名に今日の日付を付ける]({{ '/recipes/file-add-date/' | relative_url }})

## 関連するエラー

- [ファイルやフォルダーが見つからない]({{ '/errors/file-not-found/' | relative_url }})
- [ファイルの移動、コピー、削除ができない]({{ '/errors/file-operation-failed/' | relative_url }})
