---
layout: post
title: "Web API を呼び出して JSON から値を取り出す"
date: 2026-12-25 16:30:00 +0900
group: web
categories: [recipes]
summary: "画面を開かずに、天気や在庫などのデータを直接受け取ります。JSON はカスタム オブジェクトに変えて読みます。"
sources:
  - title: "HTTPのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/web"
  - title: "条件のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/conditionals"
  - title: "変数のアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/variables"
  - title: "ループのアクション リファレンス（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/loops"
  - title: "変数のデータ型（Microsoft Learn・英語）"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/variable-data-types"
---

データを配る仕組み（API）があるサービスなら、画面を操作するより速く、見た目の変更にも影響されません。

項目の名前は 2612 版の日本語の画面に合わせています。この手順は公式の説明をもとに組み立てたもので、通しで動かした確認はまだしていません。コピーしたファイルやテスト用のデータで試してから使ってください。
{: .muted}

画像は、バージョン 2612 でアクションを開いた直後の設定画面です。手順の値はまだ入っていません。選ぶものによって、欄が変わることがあります。押すと大きく表示できます。
{: .muted}

## 作り方

1. **Web サービスを呼び出します**：
   {% include shot.html file="features/http/03-invoke-web-service.webp" alt="「Web サービスを呼び出します」の設定画面" w="582" h="689" %}
   - 「URL」に API のアドレスを入れます。「メソッド」は、読み取るだけなら「GET」のままです。
   - 「受け入れる」と「コンテンツ タイプ」を、どちらも `application/json` に変えます。
   - キーが必要な API では、「カスタム ヘッダー」に `Authorization: Bearer %ApiKey%` のように、名前と値をコロンで区切って入れます。
2. **If**：`%StatusCode%` が「と等しくない (<>)」`200` のとき、記録して止めます。
3. **JSON をカスタム オブジェクトに変換**：「JSON」に `%WebServiceResponse%` を入れます。結果は `%JsonAsCustomObject%` に入ります。
   {% include shot.html file="features/variables/13-convert-json-to-custom-object.webp" alt="「JSON をカスタム オブジェクトに変換」の設定画面" w="618" h="418" %}
4. あとは名前で値を取り出します。

## 値の取り出し方

次の JSON を受け取ったときの例です。

```json
{ "city": "横浜", "items": [ { "name": "りんご", "stock": 12 }, { "name": "みかん", "stock": 0 } ] }
```

| 書き方 | 値 |
|---|---|
| `%JsonAsCustomObject['city']%` | 横浜 |
| `%JsonAsCustomObject['items'][0]['name']%` | りんご |
| `%JsonAsCustomObject['items'].Count%` | 2 |

`items` を順に処理するときは、**For each** の「反復処理を行う値」に `%JsonAsCustomObject['items']%` を入れます。

## データを送るとき

「メソッド」を「POST」にし、「要求本文」に JSON を書きます。「詳細」の「要求本文をエンコードします」をオフにします。オンのままだと、JSON の記号が別の文字に変えられて届きます。

登録に成功したときの `%StatusCode%` は、`201` などのこともあります。2の判定は、API の説明に書かれている値に合わせます。

## つまずきやすいところ

- **「受け入れる」と「コンテンツ タイプ」の最初の値は `application/xml` です**。JSON の API では両方とも変えます。
- **失敗の応答でも、アクションはエラーになりません**。2のように `%StatusCode%` を見るか、「詳細」の「エラー状態で失敗します」をオンにします。
- **キーをフローに直接書かないでください**。「認証情報の取得」で取り出します。
- **項目がないと、取り出すところでエラーになります**。値がないことがある項目は、`GetKeys` で名前の一覧を出して先に確かめられます（2612 以降）。
- NTLM 認証の API には対応していません。会社のプロキシを通る環境では、認証のエラーになることがあります。

## 設定画面を見る

使ったアクションの設定画面と説明は、次の記事にあります。

- [PADのアクション一覧　ブラウザーと HTTP]({{ '/features/pad-actions-browser-http/' | relative_url }})
- [PADのアクション一覧　条件・ループ・フロー コントロール]({{ '/features/pad-actions-flow-control/' | relative_url }})
- [PADのアクション一覧　変数]({{ '/features/pad-actions-variables/' | relative_url }})

## 関連するレシピ

- [Web ページの表を Excel に書き出す]({{ '/recipes/web-table-to-excel/' | relative_url }})
- [フォルダーや宛先をフローの外のファイルに書いておく]({{ '/recipes/flow-settings-file/' | relative_url }})
- [うまくいくまで何回かやり直す]({{ '/recipes/flow-retry/' | relative_url }})

## 関連するエラー

- [Web サービスを呼び出すことができませんでした]({{ '/errors/web-service-failed/' | relative_url }})
- [JSON の解析エラー]({{ '/errors/json-error/' | relative_url }})
- [SSL の信頼関係とプロキシ（407）のエラー]({{ '/errors/web-ssl-proxy/' | relative_url }})
- [列またはプロパティが見つかりません]({{ '/errors/column-not-found/' | relative_url }})
