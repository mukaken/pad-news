---
layout: post
title: "ファイルができるまで待つ"
date: 2026-12-25 16:17:00 +0900
group: file
categories: [recipes]
summary: "ファイルが作られるまでフローを止めます。書き込みの途中で読みに行かないための工夫も入れます。"
sources:
  - title: "ファイルのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/file"
  - title: "変数のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "フォルダーのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/folder"
  - title: "条件のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "フロー コントロールのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/flowcontrol"
  - title: "データ型のプロパティ（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/datatype-properties"
---

別のシステムが出力するファイルや、ダウンロード中のファイルを待ちます。「待機」で決まった秒数を待つより、早く、確実に進めます。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **ファイルを待機します**：「ファイルの次の状態を待機します」は「作成済み」のまま、「ファイル パス」に待つファイルのフル パスを入れます。
   {% include shot.html file="features/file/02-wait-for-file.webp" alt="「ファイルを待機します」の設定画面" w="618" h="418" %}
2. 「タイムアウト エラーで失敗しました」をオンにして、待つ秒数を決めます。
3. 「エラー発生時」を開き、時間切れになったときの動きを決めます。知らせて終わるなら、「新しいルール」でサブフローを動かします。

## 書き込みが終わるまで待つ

大きなファイルは、できた直後にはまだ書き込みの途中かもしれません。1のあとに、大きさが変わらなくなるまで待つループを置きます。

1. **変数の設定**：変数 `LastSize` に `-1` を入れます。
2. **Loop**：「開始値」`1`、「終了」`30`、「増分」`1` にします。
   {% include shot.html file="features/loops/02-loop.webp" alt="「Loop」の設定画面" w="658" h="378" %}
   1. **フォルダー内のファイルを取得**：「ファイル フィルター」に、待っているファイルの名前を入れます。
   2. **If**：`%Files[0].Size%` が「と等しい (=)」`%LastSize%` のとき、**ループを抜ける** を置きます。
   3. **変数の設定**：`LastSize` に `%Files[0].Size%` を入れます。
   4. **待機**：「期間」に `2` を入れます。

ループの中で毎回取得し直すのは、今の大きさを調べるためです。

この例では、長くても約60秒で先に進みます。そのときは、まだ書き込みが終わっていないかもしれません。大きなファイルなら、「終了」の回数や待つ秒数を増やします。できた直後は大きさが 0 のままのこともあるので、2-2 の If の中にもう1つ If を置き、`%Files[0].Size%` が 0 より大きいときだけループを抜けると、より確実です。

## つまずきやすいところ

- **2をオンにしないと、いつまでも待ち続けます**。夜間に動かすフローでは、必ずオンにします。
- **「ファイル パス」には、1つのファイルの名前を書きます**。名前が毎回変わるなら、「フォルダー内のファイルを取得」と「待機」をループで繰り返し、`%Files.Count%` が 0 でなくなるまで待ちます。
- **前回のファイルが残っていると、待たずに進みます**。始める前に、古いファイルを移すか削除しておきます。
- 逆に、ファイルが消えるのを待つこともできます。「ファイルの次の状態を待機します」を「削除済み」に変えます。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　ファイルとフォルダー]({{ '/features/pad-actions-file-folder/' | relative_url }})
- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})

## 関連するレシピ

- [Web からファイルをダウンロードして決まった場所に保存する]({{ '/recipes/web-download-file/' | relative_url }})
- [いちばん新しいファイルを1つだけ使う]({{ '/recipes/file-latest/' | relative_url }})
- [うまくいくまで何回かやり直す]({{ '/recipes/flow-retry/' | relative_url }})

## 関連するエラー

- [ファイルやフォルダーが見つからない]({{ '/errors/file-not-found/' | relative_url }})
- [ファイルの移動、コピー、削除ができない]({{ '/errors/file-operation-failed/' | relative_url }})
