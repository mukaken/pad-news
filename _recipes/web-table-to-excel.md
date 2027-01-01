---
layout: post
title: "Web ページの表を Excel に書き出す"
date: 2026-12-25 16:24:00 +0900
group: web
categories: [recipes]
summary: "表を右クリックで選ぶだけで取り出せます。何ページにも分かれた一覧も、まとめて取れます。"
sources:
  - title: "ブラウザー自動化のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/webautomation"
  - title: "Excelのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/excel"
  - title: "Web ページの自動化（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/automation-web"
---

画面の表をコピーして貼り付ける作業を置き換えます。取り出す部分は、実際のページを見ながら選びます。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **新しい Microsoft Edge を起動**：「初期 URL」にページのアドレスを入れます。
2. **Web ページからデータを抽出する**：設定画面を開いたまま、ブラウザーのウィンドウを手前に出します。「ライブ Web ヘルパー」という画面が出ます。
   {% include shot.html file="features/browser-automation-web-data-extraction/01-extract-data-from-web-page.webp" alt="「Web ページからデータを抽出する」の設定画面" w="582" h="408" %}
   1. 表の上で右クリックし、「HTML テーブル全体を抽出する」を選びます。
   2. 次のページに進むボタンがあるときは、そのボタンを右クリックし、「要素をページャーとして設定」を選びます。
   3. 「終了」を押して設定画面に戻ります。
3. 「データ保存モード」は「変数」のままにします。結果は `%DataFromWebPage%` に入ります。
4. **Excel の起動** でブックを開き、**Excel ワークシートに書き込む** で「列」`A`、「行」`2` に `%DataFromWebPage%` を書き込みます。見出しは自動では入らないものとして、1行目に先に書いておきます。
5. **Excel を閉じる**：「ドキュメントを保存」で閉じます。**Web ブラウザーを閉じる** も置きます。

## 設定のポイント

- **表の形になっていない一覧も取れます**。同じ種類の項目を2つ続けて選ぶと、残りを PAD が見つけます。
- ページャーを設定すると、何ページ分を取るかを決める欄が出ます。最初は少ないページ数で試します。
- 「データ保存モード」を「Excel スプレッドシート」にすると、そのまま Excel に入ります。保存はされないので、`%ExcelInstance%` を使って「Excel の保存」を続けます。新しいブックなので、「保存モード」を「名前を付けてドキュメントを保存」に変え、「ドキュメント パス」に保存先を入れます。

## つまずきやすいところ

- **ブラウザーの拡張機能が必要です**。右クリックしても選択肢が出ないときは、Power Automate の拡張機能がオンになっているかを確かめます。
- **「ライブ Web ヘルパー」を「終了」を押さずに閉じると、選んだ内容が消えます**。
- **取り出した表の1行目に、見出しが入っていることがあります**。見出しが2行並んだときは、4の「行」を `1` にします。
- **表があとから表示されるページでは、空のまま取り出すことがあります**。2の前に「Web ページのコンテンツを待機」を置きます。
- 自動での取得を規約で禁じているサイトがあります。使う前に、そのサイトの利用規約を確かめてください。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　ブラウザーと HTTP]({{ '/features/pad-actions-browser-http/' | relative_url }})
- [PADのアクション一覧　Excel]({{ '/features/pad-actions-excel/' | relative_url }})

## 関連するレシピ

- [Web ページの表示を待ってから操作する]({{ '/recipes/web-wait-load/' | relative_url }})
- [Excel の最後の行の下に1行追記する]({{ '/recipes/excel-append-row/' | relative_url }})
- [Web API を呼び出して JSON から値を取り出す]({{ '/recipes/web-api-json/' | relative_url }})

## 関連するエラー

- [ドロップダウンを選べない、Web のデータを抽出できない]({{ '/errors/web-dropdown-extract/' | relative_url }})
- [ブラウザーとの通信が失敗しました（拡張機能のエラー）]({{ '/errors/browser-extension/' | relative_url }})
