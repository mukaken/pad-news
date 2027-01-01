---
layout: post
title: "フォルダーの中のファイルを順に処理する"
date: 2026-12-25 16:12:00 +0900
group: file
categories: [recipes]
summary: "ファイルの一覧を取得して For each で回します。処理が終わったファイルは別のフォルダーへ移します。"
sources:
  - title: "フォルダーのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/folder"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "ファイルのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "データ型のプロパティ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

「受信フォルダーに入った PDF を全部処理する」という作業の基本の形です。終わったものを移しておくと、次に動かしたときに同じファイルを処理せずに済みます。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **フォルダー内のファイルを取得**：「フォルダー」に対象の場所、「ファイル フィルター」に `*.pdf` を入れます。
   {% include shot.html file="features/folder/03-get-files-in-folder.webp" alt="「フォルダー内のファイルを取得」の設定画面" w="582" h="417" %}
2. **For each**：「反復処理を行う値」に `%Files%` を入れます。
   {% include shot.html file="features/loops/01-for-each.webp" alt="「For each」の設定画面" w="658" h="314" %}
   1. 1つ分の処理をします。ファイルの場所は `%CurrentItem.FullName%` で渡します。
   2. **ファイルの移動**：「移動するファイル」に `%CurrentItem%`、「宛先フォルダー」に処理済みのフォルダーを指定します。
      {% include shot.html file="features/file/04-move-file.webp" alt="「ファイルの移動」の設定画面" w="582" h="393" %}

## よく使う値

| 書き方 | 入る値の例 |
|---|---|
| `%CurrentItem.FullName%` | `C:\受信\請求書.pdf` |
| `%CurrentItem.Name%` | `請求書.pdf` |
| `%CurrentItem.NameWithoutExtension%` | `請求書` |
| `%CurrentItem.Extension%` | `.pdf` |
| `%Files.Count%` | ファイルの数 |

## 設定のポイント

- 種類をいくつか指定するときは、`*.pdf;*.docx` のようにセミコロンで区切ります。
- 中のフォルダーも対象にするときは、「サブフォルダーを含める」をオンにします。
- 順番を決めたいときは、「詳細」の「並べ替え基準」で名前や日時を選びます。

## つまずきやすいところ

- **移す先に同じ名前のファイルがあると、既定では何も起きません**。エラーにもならず、元の場所に残ります。「ファイルが存在する場合」を「上書き」にするか、先に名前へ日時を付けます。
- **移す先のフォルダーは、先に作っておきます**。ないとエラーになります。
- **処理済みのフォルダーを、対象のフォルダーの中に作るときは注意します**。「サブフォルダーを含める」がオンだと、処理済みのファイルも拾います。
- **一覧は、1を実行した時点のものです**。ループの途中で増えたファイルは入りません。次に動かしたときに処理されます。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　ファイルとフォルダー]({{ '/features/pad-actions-file-folder/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})

## 関連するレシピ

- [フォルダーの中の Excel を1つのシートにまとめる]({{ '/recipes/excel-merge-files/' | relative_url }})
- [ファイル名を見てフォルダーに振り分ける]({{ '/recipes/file-sort-folder/' | relative_url }})
- [1件失敗しても、残りの処理を続ける]({{ '/recipes/flow-skip-error/' | relative_url }})

## 関連するエラー

- [ファイルやフォルダーが見つからない]({{ '/errors/file-not-found/' | relative_url }})
- [ファイルの移動、コピー、削除ができない]({{ '/errors/file-operation-failed/' | relative_url }})
