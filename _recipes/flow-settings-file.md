---
layout: post
title: "フォルダーや宛先をフローの外のファイルに書いておく"
date: 2026-12-25 16:47:00 +0900
group: flow
categories: [recipes]
summary: "保存先やメールアドレスを Excel の設定表にまとめ、最初に読み込みます。変わってもフローを直さずに済みます。"
sources:
  - title: "Excelのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "ファイルのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "変数のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "フォルダーのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/folder"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

フローのあちこちに `C:\報告` と書いてあると、変わったときに全部を探して直すことになります。1か所にまとめておけば、担当の人が自分で直せます。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## Excel に書く

`設定.xlsx` の1行目に項目の名前、2行目に値を入れます。

| 受信フォルダー | 保存先 | 宛先 |
|---|---|---|
| C:\受信 | C:\報告 | keiri@example.com |

1. **Excel の起動**：`設定.xlsx` を開きます。「読み取り専用として開く」をオンにします。
2. **Excel ワークシートから読み取る**：「ワークシートに含まれる使用可能なすべての値」を、見出しありで読み取ります。変数名を `Settings` に変えます。
   {% include shot.html file="features/excel/13-read-from-excel-worksheet.webp" alt="「Excel ワークシートから読み取る」の設定画面" w="618" h="494" %}
3. **Excel を閉じる** を置きます。
4. あとは、`%Settings[0]['保存先']%` のように使います。`[0]` は、見出しの次の行という意味です。

## テキスト ファイルに書く

Excel を開かずに済むので、少し速くなります。`設定.json` を UTF-8 で作ります。

```json
{ "受信フォルダー": "C:\\受信", "保存先": "C:\\報告", "宛先": "keiri@example.com" }
```

1. **ファイルからテキストを読み取る**：`設定.json` を指定します。
   {% include shot.html file="features/file/07-read-text-from-file.webp" alt="「ファイルからテキストを読み取る」の設定画面" w="618" h="418" %}
2. **JSON をカスタム オブジェクトに変換**：`%FileContents%` を渡します。
   {% include shot.html file="features/variables/13-convert-json-to-custom-object.webp" alt="「JSON をカスタム オブジェクトに変換」の設定画面" w="618" h="418" %}
3. `%JsonAsCustomObject['保存先']%` のように使います。

## 設定のポイント

- 読み込んだあとに **フォルダーが存在する場合** で確かめ、なければ知らせて止めます。設定の書きまちがいに、最初の段階で気づけます。
- 設定ファイルの場所だけは、フローの中に書くことになります。フローの入力変数にして、「既定値」に入れておくと直しやすくなります。
- Power Platform のソリューションで管理しているフローなら、環境変数を使う方法もあります。

## つまずきやすいところ

- **パスワードは書きません**。だれでも開けるファイルなので、「認証情報の取得」を使います。
- **JSON の中の `\` は、2つ重ねて書きます**。1つだけだと、読み取りに失敗します。`C:\temp` の `\t` のように、エラーにならずに別の文字（タブ）に変わることもあります。
- **だれかが設定ファイルを開いていても、読み取り専用なら開けます**。ただし、保存する前の変更は読み取れません。
- 項目の名前を変えると、フローの側も直す必要があります。名前は変えず、値だけを直してもらいます。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})
- [PADのアクション一覧　ファイルとフォルダー]({{ '/features/pad-actions-file-folder/' | relative_url }})
- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})

## 関連するレシピ

- [動かす前に、使う人に選んでもらう]({{ '/recipes/flow-ask-user/' | relative_url }})
- [同じ処理を別のフローに分けて、値を渡して呼び出す]({{ '/recipes/flow-child/' | relative_url }})
- [パスワードをフローに書かずに Web にサインインする]({{ '/recipes/web-login/' | relative_url }})

## 関連するエラー

- [JSON の解析エラー]({{ '/errors/json-error/' | relative_url }})
- [ファイルやフォルダーが見つからない]({{ '/errors/file-not-found/' | relative_url }})
